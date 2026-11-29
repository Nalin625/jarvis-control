package com.jarvis.control

import android.app.RemoteInput
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.widget.Toast

/** Takes the typed reply from a Jarvis reply card and sends it through the original app. */
class ReplyReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        val key = intent.getStringExtra(QuickReply.EXTRA_KEY) ?: return
        val text = RemoteInput.getResultsFromIntent(intent)?.getCharSequence(QuickReply.REPLY_KEY)?.toString().orEmpty()
        Toast.makeText(context.applicationContext, QuickReply.send(context, key, text), Toast.LENGTH_SHORT).show()
    }
}
