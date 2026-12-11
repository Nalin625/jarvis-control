package com.jarvis.control

import android.Manifest
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import android.telecom.TelecomManager
import android.telephony.TelephonyManager
import androidx.core.content.ContextCompat
import org.json.JSONObject
import java.util.UUID

/**
 * Tells the laptop when a call is ringing, so the laptop can show it with a Reject button.
 * Reject only: this never answers a call and never ends a call that is already in progress.
 */
class IncomingCallRelay : BroadcastReceiver() {
    override fun onReceive(ctx: Context, intent: Intent) {
        if (intent.getStringExtra(TelephonyManager.EXTRA_STATE) != TelephonyManager.EXTRA_STATE_RINGING) return
        val number = intent.getStringExtra(TelephonyManager.EXTRA_INCOMING_NUMBER) ?: ""
        val pending = goAsync()
        Thread {
            try {
                if (LaptopApi.paired(ctx)) {
                    val body = JSONObject()
                        .put("id", "call-" + UUID.randomUUID().toString())
                        .put("number", number)
                        .put("time", System.currentTimeMillis())
                    LaptopApi.call(ctx, "POST", "/phone/call", body, 5000)
                }
            } catch (e: Exception) {
                // The laptop is off or unreachable: nothing to show. The call still rings on the phone.
            } finally {
                pending.finish()
            }
        }.start()
    }
}

/** Rejects the call that is ringing right now. It checks the state first, so a call in progress is never ended. */
object CallReject {
    fun rejectRinging(ctx: Context): String {
        val app = ctx.applicationContext
        if (ContextCompat.checkSelfPermission(app, Manifest.permission.READ_PHONE_STATE) != PackageManager.PERMISSION_GRANTED)
            return "Allow the Phone permission in the Jarvis Control app first."
        if (ContextCompat.checkSelfPermission(app, Manifest.permission.ANSWER_PHONE_CALLS) != PackageManager.PERMISSION_GRANTED)
            return "Allow the answer and end calls permission in the Jarvis Control app first."
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.P)
            return "Rejecting a call needs Android 9 or newer."
        val tm = app.getSystemService(Context.TELEPHONY_SERVICE) as TelephonyManager
        if (tm.callState != TelephonyManager.CALL_STATE_RINGING) return "No call is ringing."
        val tc = app.getSystemService(Context.TELECOM_SERVICE) as TelecomManager
        return try {
            if (tc.endCall()) "Call rejected." else "The phone did not reject the call."
        } catch (e: SecurityException) {
            "Allow the answer and end calls permission in the Jarvis Control app first."
        }
    }
}
