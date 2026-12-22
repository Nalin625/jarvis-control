package com.jarvis.control

import android.app.NotificationManager
import android.content.Context

/**
 * Do Not Disturb on the phone. Three separate reasons can keep it on:
 * "study" (a study session is running, see StudyMode), "laptop" (the laptop sent dnd_on)
 * and "manual" (the Do not disturb tile). It is on while any reason is set.
 * Only dnd_off clears the laptop reason, and nothing else clears the manual or study reasons.
 *
 * Needs Do Not Disturb access: Settings > Apps > Special access > Do Not Disturb access > Jarvis Control.
 */
object PhoneDnd {
    private const val PREFS = "jarvis_dnd"
    const val LAPTOP = "laptop"
    const val MANUAL = "manual"
    private const val NEED_ACCESS = "Do Not Disturb needs access. Open Settings > Apps > Special access > " +
        "Do Not Disturb access, allow Jarvis Control, then ask me again."

    /** Runs after the reasons change, so the tile can show the new state. MainActivity sets it while it is on screen. */
    @Volatile
    var onChange: (() -> Unit)? = null

    private fun prefs(ctx: Context) = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE)

    private fun notifications(ctx: Context) =
        ctx.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager

    fun hasAccess(ctx: Context): Boolean = notifications(ctx).isNotificationPolicyAccessGranted

    fun isReasonOn(ctx: Context, reason: String): Boolean = prefs(ctx).getBoolean(reason, false)

    /** The reasons that are on now, in words. */
    private fun reasons(ctx: Context): List<String> = listOfNotNull(
        "study mode".takeIf { StudyMode.running(ctx) },
        "the laptop".takeIf { isReasonOn(ctx, LAPTOP) },
        "the phone tile".takeIf { isReasonOn(ctx, MANUAL) }
    )

    /** True while any reason keeps Do Not Disturb on. */
    fun isOn(ctx: Context): Boolean = reasons(ctx).isNotEmpty()

    /** "Do Not Disturb is on (study mode, the laptop)." or "Do Not Disturb is off." */
    fun describe(ctx: Context): String {
        val why = reasons(ctx)
        return if (why.isEmpty()) "Do Not Disturb is off." else "Do Not Disturb is on (${why.joinToString(", ")})."
    }

    /** Sets the laptop or manual reason. -> (ok, message). Without Do Not Disturb access nothing changes. */
    @Synchronized
    fun setReason(ctx: Context, reason: String, on: Boolean): Pair<Boolean, String> {
        if (!hasAccess(ctx)) return Pair(false, NEED_ACCESS)
        val wasOn = isOn(ctx)
        prefs(ctx).edit().putBoolean(reason, on).apply()
        afterChange(ctx, wasOn)
        return Pair(true, describe(ctx))
    }

    /** The Do not disturb tile: flips the manual reason. */
    @Synchronized
    fun toggleManual(ctx: Context): Pair<Boolean, String> = setReason(ctx, MANUAL, !isReasonOn(ctx, MANUAL))

    /**
     * Call after any reason changes, with whether Do Not Disturb was on before the change. If the on/off state
     * moved, the phone's filter follows (only when access is granted). Then the tile is told.
     */
    fun afterChange(ctx: Context, wasOn: Boolean) {
        val on = isOn(ctx)
        if (on != wasOn && hasAccess(ctx)) {
            notifications(ctx).setInterruptionFilter(
                if (on) NotificationManager.INTERRUPTION_FILTER_NONE else NotificationManager.INTERRUPTION_FILTER_ALL
            )
        }
        onChange?.invoke()
    }
}
