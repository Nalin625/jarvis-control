package com.jarvis.control

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.RemoteInput
import android.content.Context
import android.content.Intent
import android.os.Build
import android.os.Bundle
import android.service.notification.StatusBarNotification

/**
 * Quick reply from the notification shade.
 *
 * When a message arrives with an inline reply box, Jarvis posts its own card with a Reply box. Typing there
 * sends the reply through the original app's own reply action. Nothing goes to a cloud service. The reply
 * handles live in memory only, so they are gone when the phone restarts.
 */
object QuickReply {
    const val REPLY_KEY = "jarvis_reply_text"
    const val EXTRA_KEY = "jarvis_reply_key"
    private const val CHANNEL = "jarvis_quick_reply"
    private const val MAX = 30

    private class Entry(val action: PendingIntent, val input: RemoteInput, val notifId: Int)

    private val entries = LinkedHashMap<String, Entry>()

    /** Called for each new notification. Only messages that have an inline reply box are kept. */
    fun remember(context: Context, sbn: StatusBarNotification) {
        val actions = sbn.notification.actions ?: return
        var found: Entry? = null
        val notifId = sbn.key.hashCode()
        for (a in actions) {
            val inputs = a.remoteInputs
            val intent = a.actionIntent
            if (inputs != null && inputs.isNotEmpty() && intent != null) {
                found = Entry(intent, inputs[0], notifId)
                break
            }
        }
        val entry = found ?: return
        val removed = ArrayList<Entry>()
        synchronized(entries) {
            entries.remove(sbn.key)
            entries[sbn.key] = entry
            while (entries.size > MAX) {
                val first = entries.keys.first()
                entries.remove(first)?.let { removed.add(it) }
            }
        }
        removed.forEach { cancelCard(context, it.notifId) }
        postCard(context, sbn, notifId)
    }

    /** The original message was removed: drop its reply and its card. */
    fun forget(context: Context, key: String) {
        val e = synchronized(entries) { entries.remove(key) } ?: return
        cancelCard(context, e.notifId)
    }

    /** Sends the reply through the original app. Returns the words to show the person. */
    fun send(context: Context, key: String, text: String): String {
        val clean = text.trim()
        if (clean.isEmpty()) return "Nothing to send."
        val entry = synchronized(entries) { entries.remove(key) } ?: return "That message can't take a reply any more."
        val fill = Intent()
        val results = Bundle().apply { putCharSequence(entry.input.resultKey, clean) }
        RemoteInput.addResultsToIntent(arrayOf(entry.input), fill, results)
        cancelCard(context, entry.notifId)
        return try {
            entry.action.send(context, 0, fill)
            "Reply sent."
        } catch (e: PendingIntent.CanceledException) {
            "That reply can't be sent any more."
        }
    }

    private fun postCard(context: Context, sbn: StatusBarNotification, notifId: Int) {
        val nm = context.getSystemService(NotificationManager::class.java) ?: return
        nm.createNotificationChannel(NotificationChannel(CHANNEL, "Quick replies", NotificationManager.IMPORTANCE_HIGH))
        val extras = sbn.notification.extras
        val title = extras.getCharSequence(Notification.EXTRA_TITLE)?.toString().orEmpty()
        val text = extras.getCharSequence(Notification.EXTRA_TEXT)?.toString().orEmpty()
        val app = appName(context, sbn.packageName)
        val intent = Intent(context, ReplyReceiver::class.java).putExtra(EXTRA_KEY, sbn.key)
        val flags = PendingIntent.FLAG_UPDATE_CURRENT or (if (Build.VERSION.SDK_INT >= 31) PendingIntent.FLAG_MUTABLE else 0)
        val pending = PendingIntent.getBroadcast(context, notifId, intent, flags)
        val input = RemoteInput.Builder(REPLY_KEY).setLabel("Reply").build()
        val replyAction = Notification.Action.Builder(android.R.drawable.ic_menu_send, "Reply", pending)
            .addRemoteInput(input)
            .build()
        val card = Notification.Builder(context, CHANNEL)
            .setSmallIcon(android.R.drawable.stat_notify_chat)
            .setContentTitle(if (title.isBlank()) app else title)
            .setContentText(text)
            .setSubText(app)
            .addAction(replyAction)
            .setAutoCancel(true)
            .build()
        nm.notify(notifId, card)
    }

    private fun cancelCard(context: Context, id: Int) {
        context.getSystemService(NotificationManager::class.java)?.cancel(id)
    }

    private fun appName(context: Context, pkg: String): String = try {
        context.packageManager.getApplicationLabel(context.packageManager.getApplicationInfo(pkg, 0)).toString()
    } catch (e: Exception) {
        pkg
    }
}
