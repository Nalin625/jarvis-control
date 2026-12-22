package com.jarvis.control

import android.content.Context
import android.os.Handler
import android.os.Looper

/**
 * Study time on the phone. When it starts, Do Not Disturb turns on and the screen is locked.
 * When the time is up, Do Not Disturb goes off again, unless the laptop or the phone tile still keeps it on (see PhoneDnd).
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

    /** True while a session is running, by its end time. Unlike isActive, this never ends a session. */
    fun running(ctx: Context): Boolean {
        val end = prefs(ctx).getLong(KEY_END, 0L)
        return end != 0L && System.currentTimeMillis() < end
    }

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
        if (!PhoneDnd.hasAccess(ctx)) {
            return Pair(false, "Study mode needs Do Not Disturb access. Open Settings > Apps > Special access > " +
                "Do Not Disturb access, allow Jarvis Control, then ask me again.")
        }
        val wasOn = PhoneDnd.isOn(ctx)
        prefs(ctx).edit().putLong(KEY_END, System.currentTimeMillis() + mins * 60_000L).apply()
        PhoneDnd.afterChange(ctx, wasOn)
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
        return Pair(true, "Study mode stopped. " + PhoneDnd.describe(ctx))
    }

    fun status(ctx: Context): Pair<Boolean, String> {
        if (!isActive(ctx)) return Pair(true, "Study mode is off.")
        val left = (prefs(ctx).getLong(KEY_END, 0L) - System.currentTimeMillis()) / 60_000L
        return Pair(true, "Study mode is on: about $left minutes left.")
    }

    /** Ends the session: the timer is cleared and the study reason goes away. Safe to call more than once. */
    fun finish(ctx: Context) {
        endRunnable?.let { handler.removeCallbacks(it) }
        endRunnable = null
        // a recorded session counts as on here, even when its time has just run out
        val wasOn = prefs(ctx).getLong(KEY_END, 0L) != 0L || PhoneDnd.isOn(ctx)
        prefs(ctx).edit().remove(KEY_END).apply()
        PhoneDnd.afterChange(ctx, wasOn)
    }
}
