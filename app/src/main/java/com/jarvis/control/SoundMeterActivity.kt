package com.jarvis.control

import android.Manifest
import android.app.Activity
import android.content.pm.PackageManager
import android.graphics.Color
import android.media.AudioFormat
import android.media.AudioRecord
import android.media.MediaRecorder
import android.os.Bundle
import android.view.Gravity
import android.widget.Button
import android.widget.LinearLayout
import android.widget.ProgressBar
import android.widget.TextView
import java.util.Locale
import kotlin.math.log10
import kotlin.math.sqrt

/**
 * Sound meter from the phone microphone. The figure is relative to full scale (dBFS), not true decibels:
 * a phone only gives real decibels after calibration. Use it to compare places, not for exact measurements.
 */
class SoundMeterActivity : Activity() {

    private val rate = 16000
    @Volatile private var running = false
    private var peak = -90.0
    private lateinit var now: TextView
    private lateinit var label: TextView
    private lateinit var peakView: TextView
    private lateinit var bar: ProgressBar
    private lateinit var button: Button
    private lateinit var status: TextView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val pad = (16 * resources.displayMetrics.density).toInt()
        now = TextView(this).apply { textSize = 42f; setTextColor(Color.rgb(140, 240, 255)); gravity = Gravity.CENTER }
        label = TextView(this).apply { textSize = 18f; setTextColor(Color.WHITE); gravity = Gravity.CENTER }
        peakView = TextView(this).apply { textSize = 14f; setTextColor(Color.rgb(159, 180, 201)); gravity = Gravity.CENTER }
        bar = ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal).apply { max = 100; progress = 0 }
        status = TextView(this).apply {
            textSize = 12f
            setTextColor(Color.rgb(159, 180, 201))
            gravity = Gravity.CENTER
            text = "Relative level, not calibrated. Use it to compare places, not for exact measurements."
        }
        button = Button(this).apply { text = "Start"; setOnClickListener { if (running) stop() else startOrAsk() } }
        now.text = "-- dBFS"
        peakView.text = "Peak: --"
        val col = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER_HORIZONTAL
            setPadding(pad, pad, pad, pad)
            setBackgroundColor(Color.rgb(11, 18, 32))
            addView(TextView(this@SoundMeterActivity).apply { text = "Sound meter"; textSize = 20f; setTextColor(Color.WHITE); gravity = Gravity.CENTER })
            addView(now)
            addView(label)
            addView(bar)
            addView(peakView)
            addView(status)
            addView(button)
        }
        setContentView(col)
    }

    private fun startOrAsk() {
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
            start()
        } else {
            requestPermissions(arrayOf(Manifest.permission.RECORD_AUDIO), 42)
        }
    }

    override fun onRequestPermissionsResult(requestCode: Int, permissions: Array<out String>, grantResults: IntArray) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        if (requestCode == 42 && grantResults.firstOrNull() == PackageManager.PERMISSION_GRANTED) {
            start()
        } else {
            status.text = "The microphone permission is needed for the sound meter."
        }
    }

    private fun start() {
        if (running) return
        val minBuf = AudioRecord.getMinBufferSize(rate, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT)
        if (minBuf <= 0) {
            status.text = "This phone's microphone can't be read."
            return
        }
        val size = maxOf(minBuf, 4096)
        val rec = AudioRecord(MediaRecorder.AudioSource.MIC, rate, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT, size)
        if (rec.state != AudioRecord.STATE_INITIALIZED) {
            rec.release()
            status.text = "The microphone is busy. Close other recording apps and try again."
            return
        }
        running = true
        button.text = "Stop"
        Thread {
            val buf = ShortArray(size / 2)
            try {
                rec.startRecording()
                while (running) {
                    val n = rec.read(buf, 0, buf.size)
                    if (n <= 0) continue
                    var sum = 0.0
                    for (i in 0 until n) {
                        val v = buf[i].toDouble()
                        sum += v * v
                    }
                    val rms = sqrt(sum / n) / 32768.0
                    val db = if (rms <= 0.0) -90.0 else 20.0 * log10(rms)
                    runOnUiThread { show(db) }
                }
            } finally {
                try { rec.stop() } catch (e: Exception) { }
                rec.release()
            }
        }.start()
    }

    private fun stop() {
        running = false
        button.text = "Start"
    }

    private fun show(db: Double) {
        if (!running) return
        val shown = db.coerceIn(-90.0, 0.0)
        now.text = String.format(Locale.US, "%.0f dBFS", shown)
        label.text = when {
            shown < -40.0 -> "Quiet"
            shown < -20.0 -> "Normal talking"
            else -> "Loud"
        }
        bar.progress = (((shown + 60.0) / 60.0) * 100.0).toInt().coerceIn(0, 100)
        if (shown > peak) {
            peak = shown
            peakView.text = String.format(Locale.US, "Peak: %.0f dBFS", peak)
        }
    }

    override fun onPause() {
        stop()
        super.onPause()
    }
}
