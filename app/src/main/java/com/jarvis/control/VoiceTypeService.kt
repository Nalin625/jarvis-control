package com.jarvis.control

import android.accessibilityservice.AccessibilityService
import android.content.Intent
import android.os.Bundle
import android.view.accessibility.AccessibilityEvent
import android.view.accessibility.AccessibilityNodeInfo

/**
 * Puts recognised words into the text box that has focus in any app. You turn it on in Accessibility
 * settings. It changes text only when the voice typing tile asks it to, and it does not read what is typed.
 */
class VoiceTypeService : AccessibilityService() {

    companion object {
        @Volatile
        var instance: VoiceTypeService? = null
    }

    override fun onServiceConnected() {
        super.onServiceConnected()
        instance = this
    }

    override fun onAccessibilityEvent(event: AccessibilityEvent?) {
        // no events are subscribed to: this service only acts when asked
    }

    override fun onInterrupt() {}

    override fun onUnbind(intent: Intent?): Boolean {
        instance = null
        return super.onUnbind(intent)
    }

    /** Adds the words to the focused text box. Returns false when no text box has focus. */
    fun typeText(text: String): Boolean {
        val root = rootInActiveWindow ?: return false
        val focus = root.findFocus(AccessibilityNodeInfo.FOCUS_INPUT) ?: return false
        if (!focus.isEditable) return false
        val current = if (focus.isShowingHintText) "" else focus.text?.toString().orEmpty()
        val joined = if (current.isBlank()) text else "$current $text"
        val args = Bundle().apply {
            putCharSequence(AccessibilityNodeInfo.ACTION_ARGUMENT_SET_TEXT_CHARSEQUENCE, joined)
        }
        return focus.performAction(AccessibilityNodeInfo.ACTION_SET_TEXT, args)
    }
}
