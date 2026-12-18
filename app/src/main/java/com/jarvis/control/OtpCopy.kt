package com.jarvis.control

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.os.Build

/** Finds a one-time code in a phone notification and offers a Copy button, so it can be pasted without opening the app. */
object OtpCopy {
    private const val CHANNEL = "jarvis_otp"
    const val ACTION_COPY = "com.jarvis.control.OTP_COPY"
    private const val EXTRA_CODE = "code"
    private val CODE = Regex("(?<!\\d)(\\d{4,8})(?!\\d)")
    private val HINT = Regex("(?i)\\b(otp|one[- ]time|verification|verify|passcode|code)\\b")

    /** The code in the text, or null when the text has no one-time-code wording. */
    fun find(text: String): String? {
        if (!HINT.containsMatchIn(text)) return null
        return CODE.find(text)?.groupValues?.get(1)
    }

    /** Posts a notification with a Copy button when the text holds a one-time code. */
    fun offer(ctx: Context, appName: String, title: String, text: String) {
        val code = find("$title $text") ?: return
        AlertRules.log(ctx, "otp", appName, "code $code")
        val nm = ctx.getSystemService(NotificationManager::class.java) ?: return
        nm.createNotificationChannel(NotificationChannel(CHANNEL, "One-time codes", NotificationManager.IMPORTANCE_HIGH))
        val copy = Intent(ACTION_COPY).setPackage(ctx.packageName).putExtra(EXTRA_CODE, code)
        val pi = PendingIntent.getBroadcast(ctx, code.hashCode(), copy, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        val n = Notification.Builder(ctx, CHANNEL)
            .setSmallIcon(android.R.drawable.ic_dialog_info)
            .setContentTitle("Code from $appName")
            .setContentText(code)
            .setAutoCancel(true)
            .addAction(Notification.Action.Builder(null, "Copy $code", pi).build())
            .build()
        nm.notify(("otp" + code).hashCode(), n)
    }

    /** Writes the code to the clipboard when the user taps its Copy button. */
    class CopyReceiver : BroadcastReceiver() {
        override fun onReceive(ctx: Context, intent: Intent) {
            val code = intent.getStringExtra(EXTRA_CODE) ?: return
            ctx.getSystemService(ClipboardManager::class.java)?.setPrimaryClip(ClipData.newPlainText("code", code))
        }
    }
}
