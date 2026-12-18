package com.jarvis.control

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.content.Context
import android.os.Build

/**
 * Mute and keyword rules for phone notifications. A muted app stays in the phone's list but sends nothing;
 * a keyword match in any other notification raises a vibrating alert. Set through the phone server's /rules route.
 */
object AlertRules {
    private const val PREFS = "jarvis_control"
    private const val CHANNEL = "jarvis_keywords"
    private const val NOTE_ID = 7302

    private fun prefs(ctx: Context) = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE)

    fun muted(ctx: Context): Set<String> = HashSet(prefs(ctx).getStringSet("muted_apps", emptySet()) ?: emptySet())

    fun keywords(ctx: Context): List<String> =
        (prefs(ctx).getString("alert_keywords", "") ?: "").split(",").map { it.trim() }.filter { it.isNotEmpty() }

    fun setMuted(ctx: Context, packages: List<String>) {
        prefs(ctx).edit().putStringSet("muted_apps", packages.map { it.trim() }.filter { it.isNotEmpty() }.toSet()).apply()
    }

    fun setKeywords(ctx: Context, words: List<String>) {
        prefs(ctx).edit().putString("alert_keywords", words.map { it.trim() }.filter { it.isNotEmpty() }.take(30).joinToString(",")).apply()
    }

    /** Quiet hours as start and end hour (0-23). Both -1 means off. Start after end wraps past midnight. */
    fun setQuiet(ctx: Context, from: Int, to: Int) {
        prefs(ctx).edit().putInt("quiet_from", from.coerceIn(-1, 23)).putInt("quiet_to", to.coerceIn(-1, 23)).apply()
    }

    fun quietWindow(ctx: Context): Pair<Int, Int> =
        Pair(prefs(ctx).getInt("quiet_from", -1), prefs(ctx).getInt("quiet_to", -1))

    fun inQuietHours(ctx: Context): Boolean {
        val (from, to) = quietWindow(ctx)
        if (from < 0 || to < 0 || from == to) return false
        val hour = java.util.Calendar.getInstance().get(java.util.Calendar.HOUR_OF_DAY)
        return if (from < to) hour in from until to else hour >= from || hour < to
    }

    /** Keeps the last 20 alerts (keyword, OTP) so the phone can show what fired and when. */
    fun log(ctx: Context, kind: String, app: String, text: String) {
        val arr = try { org.json.JSONArray(prefs(ctx).getString("alert_log", "[]")) } catch (e: Exception) { org.json.JSONArray() }
        val item = org.json.JSONObject().put("t", System.currentTimeMillis()).put("kind", kind).put("app", app).put("text", text.take(120))
        val out = org.json.JSONArray().put(item)
        for (i in 0 until minOf(arr.length(), 19)) out.put(arr.get(i))
        prefs(ctx).edit().putString("alert_log", out.toString()).apply()
    }

    /** Low-RAM mode: lower redraw rate, no extra scale effects. Set through /rules. */
    fun lowRam(ctx: Context): Boolean = prefs(ctx).getBoolean("low_ram", false)

    fun setLowRam(ctx: Context, on: Boolean) { prefs(ctx).edit().putBoolean("low_ram", on).apply() }

    fun recent(ctx: Context): org.json.JSONArray =
        try { org.json.JSONArray(prefs(ctx).getString("alert_log", "[]")) } catch (e: Exception) { org.json.JSONArray() }

    /** Raises one alert for the first keyword found in the title or text. Silent during quiet hours. */
    fun checkKeywords(ctx: Context, appName: String, title: String, text: String) {
        if (inQuietHours(ctx)) return
        val hay = "$title $text".lowercase()
        val hit = keywords(ctx).firstOrNull { hay.contains(it.lowercase()) } ?: return
        val nm = ctx.getSystemService(NotificationManager::class.java) ?: return
        if (Build.VERSION.SDK_INT >= 26) {
            val ch = NotificationChannel(CHANNEL, "Keyword alerts", NotificationManager.IMPORTANCE_HIGH)
            ch.enableVibration(true)
            nm.createNotificationChannel(ch)
        }
        val n = Notification.Builder(ctx, CHANNEL)
            .setSmallIcon(android.R.drawable.stat_notify_chat)
            .setContentTitle("Keyword \"$hit\" in $appName")
            .setContentText(title.ifBlank { text })
            .setAutoCancel(true)
            .build()
        nm.notify(NOTE_ID, n)
        log(ctx, "keyword", appName, "$hit: ${title.ifBlank { text }}")
    }
}
