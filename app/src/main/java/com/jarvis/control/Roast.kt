package com.jarvis.control

import android.content.Context
import android.widget.Toast

/**
 * "Roast me": when the phone is unlocked, Jarvis shows one friendly roast as a small toast pop-up.
 * A toast is not a notification, so nothing is added to the notification shade.
 * At most one roast every 10 minutes, so it does not nag.
 */
object Roast {
    private const val COOLDOWN_MS = 10 * 60 * 1000L
    @Volatile private var lastShown = 0L

    private val lines = listOf(
        "Unlocked again. Your phone missed you, but not that much.",
        "Back already? Your screen time is writing a complaint.",
        "Nothing new happened in the last five minutes. I checked.",
        "You picked up the phone without a reason, didn't you?",
        "Another unlock. Your thumb is getting a workout.",
        "Did you forget why you came here? Don't worry, the phone didn't either.",
        "Go on, scroll. I'll just keep count.",
        "Still no plan after all these unlocks. Impressive.",
    )

    fun show(context: Context) {
        val now = System.currentTimeMillis()
        if (now - lastShown < COOLDOWN_MS) return
        lastShown = now
        Toast.makeText(context.applicationContext, "Jarvis: " + lines.random(), Toast.LENGTH_LONG).show()
    }
}
