package com.jarvis.control

import android.app.NotificationManager
import android.content.Context
import android.os.Handler
import android.os.Looper

/**
 * Study time on the phone. When it starts, Do Not Disturb turns on and the screen is locked.
 * When the time is up, Do Not Disturb goes off again.
 *
 * Android does not let an app unlock the screen, so you unlock it yourself (fingerprint or PIN).
 * Needs Do Not Disturb access: Settings > Apps > Special access > Do Not Disturb access > Jarvis Control.
 * Locking needs Jarvis night lock turned on in Accessibility.
 */
object StudyMode {
    private const val PREFS = "jarvis_study"
    private const val KEY_END = "end_ms"
    private val handler = Handler(Looper.getMainLooper())
    private var endRunnable: Runnable? = null

    private fun prefs(ctx: Context) = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE)

    private fun notifications(ctx: Context) =
        ctx.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager

    /** True while a study session is running. An expired session is ended here, so Do Not Disturb never stays on. */
    fun isActive(ctx: Context): Boolean {
        val end = prefs(ctx).getLong(KEY_END, 0L)
        if (end == 0L) return false
        if (System.currentTimeMillis() >= end) {
            finish(ctx)
            return false
        }
        return true
    }

    /** -> (ok, message). Turns on Do Not Disturb, locks the screen once, and ends after the minutes. */
    fun start(ctx: Context, minutes: Int, lock: NightLockService?): Pair<Boolean, String> {
        val mins = minutes.coerceIn(1, 480)
        val nm = notifications(ctx)
        if (!nm.isNotificationPolicyAccessGranted) {
            return Pair(false, "Study mode needs Do Not Disturb access. Open Settings > Apps > Special access > " +
                "Do Not Disturb access, allow Jarvis Control, then ask me again.")
        }
        nm.setInterruptionFilter(NotificationManager.INTERRUPTION_FILTER_NONE)
        prefs(ctx).edit().putLong(KEY_END, System.currentTimeMillis() + mins * 60_000L).apply()
        endRunnable?.let { handler.removeCallbacks(it) }
        val r = Runnable { finish(ctx) }
        endRunnable = r
        handler.postDelayed(r, mins * 60_000L)
        val locked = lock?.lockScreen() ?: false
        val lockNote = if (locked) " Screen locked." else
            " I couldn't lock the screen: turn on Jarvis night lock in Accessibility."
        return Pair(true, "Study mode on for $mins minutes: Do Not Disturb is on.$lockNote")
    }

    fun stop(ctx: Context): Pair<Boolean, String> {
        if (!isActive(ctx)) return Pair(true, "Study mode is not on.")
        finish(ctx)
        return Pair(true, "Study mode stopped. Do Not Disturb is off.")
    }

    fun status(ctx: Context): Pair<Boolean, String> {
        if (!isActive(ctx)) return Pair(true, "Study mode is off.")
        val left = (prefs(ctx).getLong(KEY_END, 0L) - System.currentTimeMillis()) / 60_000L
        return Pair(true, "Study mode is on: about $left minutes left.")
    }

    /** Ends the session: Do Not Disturb off and the timer cleared. Safe to call more than once. */
    fun finish(ctx: Context) {
        endRunnable?.let { handler.removeCallbacks(it) }
        endRunnable = null
        prefs(ctx).edit().remove(KEY_END).apply()
        val nm = notifications(ctx)
        if (nm.isNotificationPolicyAccessGranted) nm.setInterruptionFilter(NotificationManager.INTERRUPTION_FILTER_ALL)
    }
}
