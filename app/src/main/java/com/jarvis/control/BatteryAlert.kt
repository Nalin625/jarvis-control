package com.jarvis.control

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.os.BatteryManager
import android.os.Build

/** Tells the owner once when the phone battery reaches 20% and again at 10%. It re-arms when charging or above 25%. */
class BatteryAlert(private val ctx: Context) {
    private var low20 = false
    private var low10 = false

    private val receiver = object : BroadcastReceiver() {
        override fun onReceive(c: Context, intent: Intent) {
            val level = intent.getIntExtra(BatteryManager.EXTRA_LEVEL, -1)
            val scale = intent.getIntExtra(BatteryManager.EXTRA_SCALE, -1)
            if (level < 0 || scale <= 0) return
            val pct = level * 100 / scale
            val status = intent.getIntExtra(BatteryManager.EXTRA_STATUS, -1)
            val charging = status == BatteryManager.BATTERY_STATUS_CHARGING || status == BatteryManager.BATTERY_STATUS_FULL
            if (charging || pct > 25) { low20 = false; low10 = false; return }
            if (pct <= 10 && !low10) { low10 = true; low20 = true; say("Phone battery at $pct%") }
            else if (pct <= 20 && !low20) { low20 = true; say("Phone battery at $pct%") }
        }
    }

    fun start() { ctx.registerReceiver(receiver, IntentFilter(Intent.ACTION_BATTERY_CHANGED)) }

    fun stop() { try { ctx.unregisterReceiver(receiver) } catch (e: Exception) { } }

    private fun say(text: String) {
        val nm = ctx.getSystemService(NotificationManager::class.java) ?: return
        if (Build.VERSION.SDK_INT >= 26) nm.createNotificationChannel(NotificationChannel(CHANNEL, "Battery", NotificationManager.IMPORTANCE_HIGH))
        val n = Notification.Builder(ctx, CHANNEL)
            .setSmallIcon(android.R.drawable.stat_sys_warning)
            .setContentTitle("Battery low")
            .setContentText(text)
            .setAutoCancel(true)
            .build()
        nm.notify(NOTE_ID, n)
    }

    companion object {
        private const val CHANNEL = "jarvis_battery"
        private const val NOTE_ID = 7301
    }
}
