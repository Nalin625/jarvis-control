package com.jarvis.control

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.Service
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.os.Build
import android.os.IBinder
import androidx.core.app.NotificationCompat
import androidx.core.content.ContextCompat

class JarvisService : Service() {

    private var server: JarvisServer? = null

    companion object {
        const val PORT = 8765
        const val SERVICE_CHANNEL_ID = "jarvis_service"
        const val NOTIFY_CHANNEL_ID = "jarvis_notifications"
        const val ACTION_TOKEN_EXTRA = "token"

        /** True while the control server is up (read by the Quick Settings tile). */
        @Volatile var running = false

        /** The token the running control server checks. Pairing sends this, so the laptop always matches it. */
        @Volatile var activeToken = ""
    }

    /** "Roast me": a short roast each time the phone is unlocked (see Roast.kt). */
    private val unlockRoast = object : BroadcastReceiver() {
        override fun onReceive(context: Context, intent: Intent) {
            if (intent.action == Intent.ACTION_USER_PRESENT) Roast.show(context)
        }
    }

    override fun onCreate() {
        super.onCreate()
        createChannels()
        ContextCompat.registerReceiver(this, unlockRoast, IntentFilter(Intent.ACTION_USER_PRESENT), ContextCompat.RECEIVER_NOT_EXPORTED)
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        val token = intent?.getStringExtra(ACTION_TOKEN_EXTRA) ?: ""
        activeToken = token

        val notification = NotificationCompat.Builder(this, SERVICE_CHANNEL_ID)
            .setContentTitle("Jarvis Control")
            .setContentText("Listening on port $PORT for commands from your laptop")
            .setSmallIcon(android.R.drawable.ic_menu_manage)
            .setOngoing(true)
            .build()
        startForeground(1, notification)

        if (server == null) {
            server = JarvisServer(applicationContext, PORT).also {
                it.token = token
                it.start(fi.iki.elonen.NanoHTTPD.SOCKET_READ_TIMEOUT, false)
            }
            // turning the server on also starts the AI (Ollama) in Termux, if enabled in the app
            val p = getSharedPreferences("jarvis_control", MODE_PRIVATE)
            if (p.getBoolean("termux_autostart", false)) {
                val cmd = p.getString("termux_command", null)?.takeIf { it.isNotBlank() }
                    ?: TermuxLauncher.DEFAULT_COMMAND
                TermuxLauncher.run(applicationContext, cmd)
            }
        } else {
            server?.token = token
        }

        running = true
        JarvisTileService.refresh(this)

        // send any phone-start events the laptop has not confirmed yet (e.g. it was off at boot)
        Thread { PhoneStartReporter.deliver(applicationContext, 10, 30_000L) }.start()
        return START_STICKY
    }

    override fun onDestroy() {
        try { unregisterReceiver(unlockRoast) } catch (e: Exception) { }
        server?.stop()
        server = null
        running = false
        JarvisTileService.refresh(this)
        super.onDestroy()
    }

    override fun onBind(intent: Intent?): IBinder? = null

    private fun createChannels() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val manager = getSystemService(NotificationManager::class.java)

            val serviceChannel = NotificationChannel(
                SERVICE_CHANNEL_ID, "Jarvis background service",
                NotificationManager.IMPORTANCE_LOW
            )
            manager.createNotificationChannel(serviceChannel)

            val notifyChannel = NotificationChannel(
                NOTIFY_CHANNEL_ID, "Messages from Jarvis",
                NotificationManager.IMPORTANCE_DEFAULT
            )
            manager.createNotificationChannel(notifyChannel)
        }
    }
}
