package com.jarvis.control

import android.app.Notification
import android.content.SharedPreferences
import android.service.notification.NotificationListenerService
import android.service.notification.StatusBarNotification
import org.json.JSONArray
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL

/**
 * Mirrors phone notifications to the laptop's Jarvis server (POST /phone_notification),
 * which queues them for the native app to display in its own notification bell.
 *
 * Requires the user to grant Notification Access in Android system settings (see
 * MainActivity's "Grant Notification Access" button) — this can't be requested as a
 * normal runtime permission, only enabled/disabled from that dedicated settings screen.
 */
class JarvisNotificationListener : NotificationListenerService() {

    companion object {
        private val queueLock = Any()
    }

    private fun prefs(): SharedPreferences = getSharedPreferences("jarvis_control", MODE_PRIVATE)

    private var battery: BatteryAlert? = null

    private fun isWhatsApp(pkg: String) = pkg == "com.whatsapp" || pkg == "com.whatsapp.w4b"

    override fun onNotificationPosted(sbn: StatusBarNotification) {
        if (isWhatsApp(sbn.packageName)) {
            try {
                val n = sbn.notification
                val acts = n.actions?.joinToString("|") { it.title?.toString().orEmpty() } ?: ""
                getSharedPreferences("jarvis_control", MODE_PRIVATE).edit().putString("wa_last",
                    java.text.SimpleDateFormat("HH:mm:ss", java.util.Locale.getDefault()).format(java.util.Date()) +
                        " category=" + (n.category ?: "none") + " buttons=[" + acts + "] title=" +
                        (n.extras.getCharSequence(Notification.EXTRA_TITLE)?.toString() ?: "")).apply()
            } catch (e: Exception) { }
            CallAssistService.waPosted(sbn)
        }
        val p = prefs()

        // never mirror our own app's notifications (the foreground-service status bar entry) — avoids a loop
        if (sbn.packageName == packageName) return

        // group summary entries duplicate the individual notifications underneath them
        if ((sbn.notification.flags and Notification.FLAG_GROUP_SUMMARY) != 0) return

        val extras = sbn.notification.extras
        val title = extras.getCharSequence(Notification.EXTRA_TITLE)?.toString().orEmpty()
        val text = extras.getCharSequence(Notification.EXTRA_TEXT)?.toString().orEmpty()
        if (title.isBlank() && text.isBlank()) return

        // a one-time code gets a notification with a Copy button
        try { OtpCopy.offer(applicationContext, sbn.packageName, title, text) } catch (e: Exception) { }

        // quick reply: a message with an inline reply box used to get a second "Jarvis Control" card, so every
        // message popped up twice. The card is now off unless the quick_reply_cards setting is turned on.
        if (!sbn.isOngoing && p.getBoolean("quick_reply_cards", false)) try { QuickReply.remember(applicationContext, sbn) } catch (e: Exception) { }

        val appName = try {
            packageManager.getApplicationLabel(
                packageManager.getApplicationInfo(sbn.packageName, 0)
            ).toString()
        } catch (e: Exception) {
            sbn.packageName
        }

        // Keep every notification on the phone itself (no laptop needed). Ongoing ones (music player,
        // downloads, "service running") are not "pop-ups", so they are left out.
        if ((sbn.notification.flags and Notification.FLAG_ONGOING_EVENT) == 0) {
            try { NotifStore.add(applicationContext, sbn.packageName, appName, title, text, sbn.postTime) } catch (e: Exception) { }
        }

        // muted apps stay in the phone's list but send nothing; a keyword match in any other app raises an alert
        if (AlertRules.muted(applicationContext).contains(sbn.packageName)) return
        try { AlertRules.checkKeywords(applicationContext, appName, title, text) } catch (e: Exception) { }

        // sending to the laptop is the separate NOTIFY switch
        if (!p.getBoolean("notif_forward_enabled", false)) return

        val ip = p.getString("laptop_ip", "")?.trim().orEmpty()
        val port = p.getString("laptop_port", "8899")?.trim()?.ifEmpty { "8899" } ?: "8899"
        val token = p.getString("laptop_token", "")?.trim().orEmpty()

        val payload = JSONObject()
            .put("app", appName)
            .put("title", title)
            .put("text", text)
            .put("ts", sbn.postTime / 1000.0)
            .put("key", sbn.key)

        Thread { sendOrQueue(payload, LaptopApi.host(applicationContext).ifEmpty { ip }, port, token) }.start()
    }

    // ---- never lose a notification: if the laptop is asleep/unreachable, keep it on the
    // phone in a small offline queue and flush it the next time a send succeeds. ----
    private fun post(payload: JSONObject, ip: String, port: String, token: String): Boolean {
        return try {
            val conn = URL("http://$ip:$port/phone_notification").openConnection() as HttpURLConnection
            conn.requestMethod = "POST"
            conn.doOutput = true
            conn.connectTimeout = 4000
            conn.readTimeout = 4000
            conn.setRequestProperty("Content-Type", "application/json")
            conn.setRequestProperty("X-Jarvis-Token", token)
            conn.outputStream.use { it.write(payload.toString().toByteArray()) }
            val ok = conn.responseCode in 200..299
            conn.disconnect()
            ok
        } catch (e: Exception) {
            false
        }
    }

    private fun sendOrQueue(payload: JSONObject, ip: String, port: String, token: String) {
        synchronized(queueLock) {
            val p = prefs()
            val queue = try { JSONArray(p.getString("notif_queue", "[]")) } catch (e: Exception) { JSONArray() }
            queue.put(payload)
            val remaining = JSONArray()
            var offline = false
            for (i in 0 until queue.length()) {
                val item = queue.getJSONObject(i)
                if (offline || !post(item, ip, port, token)) {
                    offline = true
                    remaining.put(item)
                }
            }
            // cap the offline backlog so it can't grow forever (keeps the newest 300)
            val trimmed = JSONArray()
            val from = maxOf(0, remaining.length() - 300)
            for (i in from until remaining.length()) trimmed.put(remaining.get(i))
            p.edit().putString("notif_queue", trimmed.toString()).apply()
        }
    }

    /** When access is (re)connected, also save what is already showing in the shade. */
    override fun onListenerConnected() {
        super.onListenerConnected()
        if (battery == null) battery = BatteryAlert(applicationContext).also { it.start() }
        try {
            for (sbn in activeNotifications ?: emptyArray()) {
                if (sbn.packageName == packageName) continue
                val n = sbn.notification
                if ((n.flags and Notification.FLAG_GROUP_SUMMARY) != 0 || (n.flags and Notification.FLAG_ONGOING_EVENT) != 0) continue
                val title = n.extras.getCharSequence(Notification.EXTRA_TITLE)?.toString().orEmpty()
                val text = n.extras.getCharSequence(Notification.EXTRA_TEXT)?.toString().orEmpty()
                if (title.isBlank() && text.isBlank()) continue
                val app = try { packageManager.getApplicationLabel(packageManager.getApplicationInfo(sbn.packageName, 0)).toString() } catch (e: Exception) { sbn.packageName }
                NotifStore.add(applicationContext, sbn.packageName, app, title, text, sbn.postTime)
            }
        } catch (e: Exception) { }
    }

    override fun onDestroy() {
        battery?.stop()
        battery = null
        super.onDestroy()
    }

    override fun onNotificationRemoved(sbn: StatusBarNotification) {
        QuickReply.forget(applicationContext, sbn.key)
        if (isWhatsApp(sbn.packageName)) CallAssistService.waRemoved(sbn.key)
        // intentionally not mirrored: dismissing a notification on the phone must NOT remove it
        // from Jarvis. The phone (NotifStore) and the laptop each keep their own permanent archive.
    }
}
