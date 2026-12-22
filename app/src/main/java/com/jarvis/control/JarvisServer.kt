package com.jarvis.control

import android.app.KeyguardManager
import android.app.NotificationManager
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.hardware.camera2.CameraManager
import android.media.AudioManager
import android.net.Uri
import android.os.BatteryManager
import android.os.Build
import android.os.SystemClock
import android.os.VibrationEffect
import android.os.Vibrator
import android.os.VibratorManager
import androidx.core.app.NotificationCompat
import androidx.core.content.ContextCompat
import fi.iki.elonen.NanoHTTPD
import org.json.JSONArray
import org.json.JSONObject
import java.io.ByteArrayInputStream

/**
 * Serves the same API shape as the laptop-side jarvis_phone_server.py,
 * so the laptop's commands ("phone battery", "vibrate phone", etc.) work
 * identically whether this is a real app or the old Termux script.
 *
 * Every request except /ping must include header: X-Jarvis-Token: <token>
 */
class JarvisServer(private val context: Context, port: Int) : NanoHTTPD(port) {

    var token: String = ""

    private fun json(body: JSONObject, status: Response.Status = Response.Status.OK): Response {
        return newFixedLengthResponse(status, "application/json", body.toString())
    }

    private fun unauthorized(): Response {
        return json(JSONObject().put("error", "missing or incorrect X-Jarvis-Token"), Response.Status.UNAUTHORIZED)
    }

    override fun serve(session: IHTTPSession): Response {
        val path = session.uri

        if (path != "/ping") {
            val providedToken = session.headers["x-jarvis-token"]
            // an empty token means nothing is allowed in: a server that accepts anyone never runs
            if (token.isEmpty() || providedToken != token) {
                return unauthorized()
            }
        }

        return try {
            when (path) {
                "/ping" -> handlePing()
                "/battery" -> handleBattery()
                "/status" -> handleStatus()
                "/ai/start" -> handleAiStart()
                "/ai/stop" -> handleAiStop()
                "/sms/send" -> handleSmsSend(session)
                "/mic/start" -> handleMicStart()
                "/mic/stop" -> handleMicStop()
                "/mic/once" -> handleMicOnce()
                "/call/answer" -> handleCallAnswer()
                "/call/mode" -> handleCallMode(session)
                "/call/test" -> handleCallTest()
                "/call/reject" -> handleCallReject()
                "/find" -> handleFind(session)
                "/rules" -> handleRules(session)
                "/speak" -> handleSpeak(session)
                "/media" -> handleMedia(session)
                "/ringer" -> handleRinger(session)
                "/study" -> handleStudy(session)
                "/location" -> handleLocation()
                "/notify" -> handleNotify(session)
                "/vibrate" -> handleVibrate()
                "/open" -> handleOpen(session)
                "/volume" -> handleVolume(session)
                "/torch" -> handleTorch(session)
                "/camera/shot" -> handleCameraShot(session)
                "/motion/status" -> handleMotionStatus()
                "/motion/stop" -> handleMotionStop()
                "/intel/recent" -> handleIntelRecent()
                "/osint/run" -> handleOsintRun(session)
                "/osint/projects" -> handleOsintProjects()
                "/insta/status" -> handleInstaStatus()
                "/insta/shutter" -> handleInstaShutter()
                "/insta/tap" -> handleInstaTap(session)
                "/whatsapp/video" -> handleWhatsAppVideo()
                "/clipboard" -> handleClipboard(session)
                "/screen.jpg" -> handleScreenFrame(session)
                "/screen/status" -> handleScreenStatus()
                "/lock" -> handleLock()
                "/power" -> handlePower()
                "/apps" -> handleApps()
                "/tap" -> handleTap(session)
                "/swipe" -> handleSwipe(session)
                "/nav" -> handleNav(session)
                else -> json(JSONObject().put("error", "unknown endpoint"), Response.Status.NOT_FOUND)
            }
        } catch (e: Exception) {
            json(JSONObject().put("error", e.message ?: "unknown error"), Response.Status.INTERNAL_ERROR)
        }
    }

    private fun readBody(session: IHTTPSession): JSONObject {
        val files = HashMap<String, String>()
        session.parseBody(files)
        val raw = files["postData"] ?: "{}"
        return try { JSONObject(raw) } catch (e: Exception) { JSONObject() }
    }

    private fun handlePing(): Response {
        return json(JSONObject().put("ok", true).put("message", "Jarvis Control app is alive."))
    }

    private fun handleBattery(): Response {
        val bm = context.getSystemService(Context.BATTERY_SERVICE) as BatteryManager
        val pct = bm.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY)
        val statusIntent = context.registerReceiver(null, IntentFilter(Intent.ACTION_BATTERY_CHANGED))
        val status = statusIntent?.getIntExtra(BatteryManager.EXTRA_STATUS, -1) ?: -1
        val charging = status == BatteryManager.BATTERY_STATUS_CHARGING || status == BatteryManager.BATTERY_STATUS_FULL
        return json(
            JSONObject()
                .put("percentage", pct)
                .put("status", if (charging) "charging" else "discharging")
        )
    }

    /** One-call device summary for the laptop's live phone card. */
    private fun handleStatus(): Response {
        val sticky = context.registerReceiver(null, IntentFilter(Intent.ACTION_BATTERY_CHANGED))
        val level = sticky?.getIntExtra(BatteryManager.EXTRA_LEVEL, -1) ?: -1
        val scale = sticky?.getIntExtra(BatteryManager.EXTRA_SCALE, 100) ?: 100
        val pct = if (level >= 0 && scale > 0) level * 100 / scale else -1
        val st = sticky?.getIntExtra(BatteryManager.EXTRA_STATUS, -1) ?: -1
        val charging = st == BatteryManager.BATTERY_STATUS_CHARGING || st == BatteryManager.BATTERY_STATUS_FULL
        val tempC = (sticky?.getIntExtra(BatteryManager.EXTRA_TEMPERATURE, 0) ?: 0) / 10.0

        @Suppress("DEPRECATION")
        val rssi = try {
            val wm = context.applicationContext.getSystemService(Context.WIFI_SERVICE) as android.net.wifi.WifiManager
            wm.connectionInfo?.rssi ?: 0
        } catch (e: Exception) { 0 }

        val sf = android.os.StatFs(android.os.Environment.getDataDirectory().path)
        val am = context.getSystemService(Context.ACTIVITY_SERVICE) as android.app.ActivityManager
        val mi = android.app.ActivityManager.MemoryInfo()
        am.getMemoryInfo(mi)

        return json(
            JSONObject()
                .put("ok", true)
                .put("name", Build.MODEL)
                .put("battery", pct)
                .put("charging", charging)
                .put("temp_c", tempC)
                .put("wifi_dbm", rssi)
                .put("storage_free_gb", sf.availableBytes / 1_000_000_000.0)
                .put("storage_total_gb", sf.totalBytes / 1_000_000_000.0)
                .put("ram_free_mb", mi.availMem / 1_000_000)
                .put("ram_total_mb", mi.totalMem / 1_000_000)
        )
    }

    /** The laptop asks for the phone AI when Gemini is exhausted: start Ollama in Termux. */
    private fun micDenied(): Response =
        json(JSONObject().put("error", "Open Jarvis Control once and tap ALLOW MICROPHONE."), Response.Status.INTERNAL_ERROR)

    private fun handleMicStart(): Response {
        if (!MicService.hasPermission(context)) return micDenied()
        MicService.setListening(context.applicationContext, true)
        return json(JSONObject().put("ok", true).put("listening", true))
    }

    private fun handleMicStop(): Response {
        MicService.setListening(context.applicationContext, false)
        return json(JSONObject().put("ok", true).put("listening", false))
    }

    private fun handleMicOnce(): Response {
        if (!MicService.hasPermission(context)) return micDenied()
        MicService.listenOnce(context.applicationContext)
        return json(JSONObject().put("ok", true))
    }

    private fun handleCallAnswer(): Response =
        if (CallAssistService.answerNow()) json(JSONObject().put("ok", true).put("message", "Jarvis is answering the call."))
        else json(JSONObject().put("error", "No call is ringing, or the call assistant is off."))

    private fun handleCallMode(session: IHTTPSession): Response {
        val body = readBody(session)
        val m = body.optString("mode", "").lowercase()
        if (m != "ask" && m != "auto" && m != "off") return json(JSONObject().put("error", "mode must be ask, auto or off"))
        if (body.has("rings")) {
            context.applicationContext.getSharedPreferences("jarvis_control", Context.MODE_PRIVATE)
                .edit().putInt("call_rings", body.optInt("rings", 3).coerceIn(1, 10)).apply()
        }
        val ok = CallAssistService.setMode(context.applicationContext, m)
        return if (ok) json(JSONObject().put("ok", true).put("message", "Call assistant: $m"))
        else json(JSONObject().put("error", "Open the Jarvis Control app and allow the phone permissions first, then try again."))
    }

    private fun handleCallReject(): Response {
        val msg = CallReject.rejectRinging(context)
        return if (msg == "Call rejected.") json(JSONObject().put("ok", true).put("message", msg))
        else json(JSONObject().put("error", msg))
    }

    private fun handleCallTest(): Response =
        if (CallAssistService.test()) json(JSONObject().put("ok", true).put("message", "Test call started. Talk to the phone."))
        else json(JSONObject().put("error", "Call assistant is off. Turn it on in the phone app first."))

    private fun handleAiStart(): Response {
        val p = context.getSharedPreferences("jarvis_control", Context.MODE_PRIVATE)
        val cmd = p.getString("termux_command", null)?.takeIf { it.isNotBlank() } ?: TermuxLauncher.DEFAULT_COMMAND
        val err = TermuxLauncher.run(context.applicationContext, cmd)
        return if (err == null) json(JSONObject().put("ok", true))
        else json(JSONObject().put("error", err), Response.Status.INTERNAL_ERROR)
    }

    /** Stops the Ollama server in Termux. Called when the laptop shuts down. Needs 'procps' in Termux (pkg install procps). */
    /** Sends one text message. The laptop asks you to approve it first. Needs the SEND_SMS permission, allowed in the phone's app settings. */
    private fun handleSmsSend(session: IHTTPSession): Response {
        val body = readBody(session)
        val number = body.optString("number", "").trim()
        val message = body.optString("message", "")
        if (number.isEmpty() || message.isEmpty()) {
            return json(JSONObject().put("error", "Missing number or message"), Response.Status.BAD_REQUEST)
        }
        if (context.checkSelfPermission(android.Manifest.permission.SEND_SMS) != android.content.pm.PackageManager.PERMISSION_GRANTED) {
            return json(JSONObject().put("error", "Allow text messages for Jarvis Control in the phone's app settings"), Response.Status.FORBIDDEN)
        }
        return try {
            smsManager().sendTextMessage(number, null, message, null, null)
            json(JSONObject().put("ok", true))
        } catch (e: Exception) {
            json(JSONObject().put("error", "Could not send: ${e.message}"), Response.Status.INTERNAL_ERROR)
        }
    }

    @Suppress("DEPRECATION")
    private fun smsManager(): android.telephony.SmsManager =
        if (Build.VERSION.SDK_INT >= 31) context.getSystemService(android.telephony.SmsManager::class.java)
        else android.telephony.SmsManager.getDefault()

    private fun handleAiStop(): Response {
        val err = TermuxLauncher.run(context.applicationContext, "pkill -f 'ollama serve' || true")
        return if (err == null) json(JSONObject().put("ok", true))
        else json(JSONObject().put("error", err), Response.Status.INTERNAL_ERROR)
    }

    private fun handleRules(session: IHTTPSession): Response {
        val body = readBody(session)
        fun list(key: String): List<String> {
            val a = body.optJSONArray(key) ?: return emptyList()
            return (0 until a.length()).map { a.optString(it) }
        }
        if (body.has("muted")) AlertRules.setMuted(context, list("muted"))
        if (body.has("keywords")) AlertRules.setKeywords(context, list("keywords"))
        if (body.has("quiet_from") || body.has("quiet_to")) {
            val (curFrom, curTo) = AlertRules.quietWindow(context)
            AlertRules.setQuiet(context, body.optInt("quiet_from", curFrom), body.optInt("quiet_to", curTo))
        }
        if (body.has("low_ram")) AlertRules.setLowRam(context, body.optBoolean("low_ram", false))
        val (qFrom, qTo) = AlertRules.quietWindow(context)
        return json(JSONObject()
            .put("muted", JSONArray(AlertRules.muted(context).toList()))
            .put("keywords", JSONArray(AlertRules.keywords(context)))
            .put("quiet_from", qFrom)
            .put("quiet_to", qTo)
            .put("quiet_now", AlertRules.inQuietHours(context))
            .put("low_ram", AlertRules.lowRam(context))
            .put("recent", AlertRules.recent(context)))
    }

    private fun handleFind(session: IHTTPSession): Response {
        val on = readBody(session).optBoolean("on", true)
        if (on) FindPhone.start(context) else FindPhone.stop(context)
        return json(JSONObject().put("ok", true).put("ringing", FindPhone.ringing))
    }

    private fun handleSpeak(session: IHTTPSession): Response {
        val text = readBody(session).optString("text", "").take(500)
        if (text.isBlank()) return json(JSONObject().put("error", "no text"), Response.Status.BAD_REQUEST)
        PhoneTts.speak(context, text)
        return json(JSONObject().put("ok", true))
    }

    private fun handleMedia(session: IHTTPSession): Response {
        val key = readBody(session).optString("key", "")
        return if (PhoneMedia.send(context, key)) json(JSONObject().put("ok", true))
        else json(JSONObject().put("error", "unknown key"), Response.Status.BAD_REQUEST)
    }

    /**
     * Study mode: {"action":"start","minutes":45} | {"action":"stop"} | {"action":"status"}.
     * The laptop's Do Not Disturb: {"action":"dnd_on"} | {"action":"dnd_off"} (its own reason, never ends a study session).
     */
    private fun handleStudy(session: IHTTPSession): Response {
        val body = readBody(session)
        val (ok, message) = when (body.optString("action", "start")) {
            "stop" -> StudyMode.stop(context)
            "status" -> StudyMode.status(context)
            "dnd_on" -> PhoneDnd.setReason(context, PhoneDnd.LAPTOP, true)
            "dnd_off" -> PhoneDnd.setReason(context, PhoneDnd.LAPTOP, false)
            else -> StudyMode.start(context, body.optInt("minutes", 45), NightLockService.instance)
        }
        val reply = JSONObject().put("ok", ok).put("message", message)
        if (!ok) reply.put("error", message)
        return json(reply, if (ok) Response.Status.OK else Response.Status.BAD_REQUEST)
    }

    private fun handleRinger(session: IHTTPSession): Response {
        val err = PhoneRinger.set(context, readBody(session).optString("mode", ""))
        return if (err == null) json(JSONObject().put("ok", true))
        else json(JSONObject().put("error", err), Response.Status.BAD_REQUEST)
    }

    private fun handleLocation(): Response {
        val (loc, err) = PhoneLocation.lastFix(context)
        if (loc == null) return json(JSONObject().put("error", err ?: "no location"), Response.Status.BAD_REQUEST)
        return json(
            JSONObject()
                .put("ok", true)
                .put("lat", loc.latitude)
                .put("lon", loc.longitude)
                .put("accuracy_m", loc.accuracy.toInt())
                .put("age_s", (System.currentTimeMillis() - loc.time) / 1000)
                .put("maps", "https://maps.google.com/?q=${loc.latitude},${loc.longitude}")
        )
    }

    private fun handleNotify(session: IHTTPSession): Response {
        val body = readBody(session)
        val message = body.optString("message", "")

        val channelId = "jarvis_notifications"
        val manager = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        val notification = NotificationCompat.Builder(context, channelId)
            .setContentTitle("Jarvis")
            .setContentText(message)
            .setSmallIcon(android.R.drawable.ic_dialog_info)
            .setPriority(NotificationCompat.PRIORITY_DEFAULT)
            .build()
        manager.notify(System.currentTimeMillis().toInt(), notification)

        return json(JSONObject().put("ok", true))
    }

    private fun handleVibrate(): Response {
        val vibrator: Vibrator = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            val vm = context.getSystemService(Context.VIBRATOR_MANAGER_SERVICE) as VibratorManager
            vm.defaultVibrator
        } else {
            @Suppress("DEPRECATION")
            context.getSystemService(Context.VIBRATOR_SERVICE) as Vibrator
        }
        vibrator.vibrate(VibrationEffect.createOneShot(500, VibrationEffect.DEFAULT_AMPLITUDE))
        return json(JSONObject().put("ok", true))
    }

    private fun handleOpen(session: IHTTPSession): Response {
        val body = readBody(session)
        val target = body.optString("target", "")

        val intent: Intent = if (target.startsWith("http://") || target.startsWith("https://")) {
            Intent(Intent.ACTION_VIEW, Uri.parse(target))
        } else {
            // Treat as an Android package name, e.g. "com.whatsapp"
            context.packageManager.getLaunchIntentForPackage(target)
                ?: return json(JSONObject().put("error", "No app found for '$target' (expected a URL or an exact package name)"))
        }
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        context.startActivity(intent)
        return json(JSONObject().put("ok", true))
    }

    private fun handleVolume(session: IHTTPSession): Response {
        val body = readBody(session)
        val direction = body.optString("direction", "up")
        val am = context.getSystemService(Context.AUDIO_SERVICE) as AudioManager
        val adjust = if (direction == "up") AudioManager.ADJUST_RAISE else AudioManager.ADJUST_LOWER
        am.adjustStreamVolume(AudioManager.STREAM_MUSIC, adjust, AudioManager.FLAG_SHOW_UI)
        val current = am.getStreamVolume(AudioManager.STREAM_MUSIC)
        val max = am.getStreamMaxVolume(AudioManager.STREAM_MUSIC)
        return json(JSONObject().put("ok", true).put("message", "Volume: $current/$max"))
    }

    private fun handleTorch(session: IHTTPSession): Response {
        val body = readBody(session)
        val state = body.optString("state", "on")

        if (ContextCompat.checkSelfPermission(context, android.Manifest.permission.CAMERA)
            != android.content.pm.PackageManager.PERMISSION_GRANTED
        ) {
            return json(JSONObject().put("error", "Camera permission not granted — open the app once and allow it."))
        }

        val cameraManager = context.getSystemService(Context.CAMERA_SERVICE) as CameraManager
        val camId = cameraManager.cameraIdList.firstOrNull { id ->
            cameraManager.getCameraCharacteristics(id)
                .get(android.hardware.camera2.CameraCharacteristics.FLASH_INFO_AVAILABLE) == true
        } ?: return json(JSONObject().put("error", "No flash-capable camera found on this device."))

        cameraManager.setTorchMode(camId, state == "on")
        return json(JSONObject().put("ok", true))
    }

    /**
     * POST {"facing": "back"|"front", "max_side": 1600, "quality": 88} -> one still photo, silently taken by
     * ShotService (a camera foreground service) and returned as base64 JPEG. The phone keeps a copy in
     * Pictures/Jarvis and posts a notification, so a photo is never taken without the owner seeing it.
     */
    /** Motion watch: starts the watch if needed and says whether anything moved in the last 8 seconds. */
    private fun handleMotionStatus(): Response {
        if (ContextCompat.checkSelfPermission(context, android.Manifest.permission.CAMERA)
            != android.content.pm.PackageManager.PERMISSION_GRANTED
        ) return json(JSONObject().put("error", "Camera permission not granted - open the app once and allow it."))
        val wasRunning = com.jarvis.control.MotionBridge.running
        com.jarvis.control.MotionBridge.lastAskAt = android.os.SystemClock.uptimeMillis()
        if (!wasRunning) com.jarvis.control.MotionService.start(context)
        val now = android.os.SystemClock.uptimeMillis()
        val last = com.jarvis.control.MotionBridge.lastMotionAt
        val moving = last > 0 && now - last < 8000L
        return json(
            JSONObject()
                .put("ok", true)
                .put("running", com.jarvis.control.MotionBridge.running)
                .put("starting", !wasRunning)
                .put("moving", moving)
                .put("score", Math.round(com.jarvis.control.MotionBridge.score * 10) / 10.0)
        )
    }

    private fun handleMotionStop(): Response {
        com.jarvis.control.MotionBridge.lastAskAt = 0L
        com.jarvis.control.MotionService.stop(context)
        return json(JSONObject().put("ok", true))
    }

    /** The latest Intelligence reports saved on this phone, as plain text, for the laptop to show. */
    private fun handleIntelRecent(): Response {
        val db = com.jarvis.control.intel.IntelDb.get(context)
        val arr = JSONArray()
        for (row in db.history(5)) {
            val text = db.report(row.id)?.toText()?.take(1500) ?: ""
            arr.put(JSONObject().put("title", row.title).put("ts", row.ts).put("text", text))
        }
        return json(JSONObject().put("ok", true).put("items", arr))
    }

    /** Runs one OSINT check for the laptop: body {kind, input, project}. Returns the report text and where it was saved. */
    private fun handleOsintRun(session: IHTTPSession): Response {
        val body = readBody(session)
        val kind = body.optString("kind")
        val input = body.optString("input")
        if (kind.isBlank() || input.isBlank()) return json(JSONObject().put("error", "kind and input are needed"))
        return try {
            val r = com.jarvis.control.intel.OsintRunner.run(context, kind, input)
            val saved = com.jarvis.control.intel.OsintRunner.save(context, body.optString("project"), r)
            json(JSONObject().put("ok", true).put("title", r.title).put("text", r.toText().take(6000))
                .put("saved_to", saved ?: JSONObject.NULL))
        } catch (e: Throwable) {
            json(JSONObject().put("error", "the check stopped (${e.javaClass.simpleName}); nothing was saved"))
        }
    }

    private fun handleOsintProjects(): Response {
        val store = com.jarvis.control.intel.SqlWorkspaceStore.get(context)
        val arr = JSONArray()
        for (p in store.projects()) arr.put(JSONObject().put("name", p.name).put("items", store.items(p.id).size))
        return json(JSONObject().put("ok", true).put("projects", arr))
    }

    private fun handleCameraShot(session: IHTTPSession): Response {
        val body = readBody(session)
        val facing = if (body.optString("facing", "back") == "front") "front" else "back"
        val maxSide = body.optInt("max_side", 1600).coerceIn(640, 2048)
        val quality = body.optInt("quality", 88).coerceIn(50, 95)
        if (ContextCompat.checkSelfPermission(context, android.Manifest.permission.CAMERA)
            != android.content.pm.PackageManager.PERMISSION_GRANTED
        ) {
            return json(JSONObject().put("error", "Camera permission not granted — open the app once and allow it."))
        }
        val shot = ShotBridge.take(context, facing, maxSide, quality, body.optBoolean("look", false))
        val err = shot.error
        if (err != null || shot.jpeg == null) {
            return json(JSONObject().put("error", err ?: "no picture was taken"))
        }
        return json(
            JSONObject()
                .put("ok", true)
                .put("jpeg_b64", android.util.Base64.encodeToString(shot.jpeg, android.util.Base64.NO_WRAP))
                .put("width", shot.width)
                .put("height", shot.height)
                .put("saved", shot.savedAs)
        )
    }

    /** Is Instagram in front, and is the Jarvis Shutter accessibility service on? */
    private fun handleInstaStatus(): Response {
        val fg = InstaShutterService.foreground
        return json(
            JSONObject()
                .put("connected", InstaShutterService.instance != null)
                .put("foreground", fg)
                .put("instagram_open", fg == InstaShutterService.INSTAGRAM)
        )
    }

    /** Presses Instagram's shutter. If the button has no label, returns one screenshot so the laptop can find it. */
    private fun handleInstaShutter(): Response {
        val svc = InstaShutterService.instance
            ?: return json(JSONObject().put("error", "Jarvis Shutter is off. Turn it on in Settings > Accessibility."))
        if (InstaShutterService.foreground != InstaShutterService.INSTAGRAM) {
            return json(JSONObject().put("error", "Instagram is not open on the phone."))
        }
        val found = svc.tapShutterByLabel()
        if (found == "tapped") return json(JSONObject().put("ok", true).put("method", "label"))
        if (found != "no label") return json(JSONObject().put("error", found.removePrefix("error: ")))
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.R) {
            return json(JSONObject().put("error", "the shutter has no label and this Android is too old for the AI fallback"))
        }
        val jpg = svc.screenshotJpeg()
            ?: return json(JSONObject().put("error", "could not take a screenshot of Instagram"))
        return json(
            JSONObject()
                .put("ok", false)
                .put("need_ai", true)
                .put("jpeg_b64", android.util.Base64.encodeToString(jpg, android.util.Base64.NO_WRAP))
        )
    }

    /** Taps a point given as fractions of the screen: {"x": 0.5, "y": 0.8}. */
    private fun handleInstaTap(session: IHTTPSession): Response {
        val svc = InstaShutterService.instance
            ?: return json(JSONObject().put("error", "Jarvis Shutter is off. Turn it on in Settings > Accessibility."))
        if (InstaShutterService.foreground != InstaShutterService.INSTAGRAM) {
            return json(JSONObject().put("error", "Instagram is not open on the phone."))
        }
        val b = readBody(session)
        val fx = b.optDouble("x", -1.0)
        val fy = b.optDouble("y", -1.0)
        if (fx < 0 || fy < 0 || fx > 1 || fy > 1) {
            return json(JSONObject().put("error", "x and y must be between 0 and 1"))
        }
        val result = svc.tapNormalized(fx, fy)
        return if (result == "tapped") {
            json(JSONObject().put("ok", true))
        } else {
            json(JSONObject().put("error", result.removePrefix("error: ")))
        }
    }

    /** Presses WhatsApp's "Video call" button in the open chat. Works only while WhatsApp is in front. */
    private fun handleWhatsAppVideo(): Response {
        val svc = InstaShutterService.instance
            ?: return json(JSONObject().put("error", "Jarvis Shutter is off. Turn it on in Settings > Accessibility."))
        val fg = InstaShutterService.foreground
        if (fg != InstaShutterService.WHATSAPP && fg != InstaShutterService.WHATSAPP_BUSINESS) {
            return json(JSONObject().put("error", "WhatsApp is not open on the phone yet."))
        }
        val found = svc.tapWhatsAppVideoByLabel()
        return when (found) {
            "tapped" -> json(JSONObject().put("ok", true))
            "no label" -> json(JSONObject().put("error", "the video call button is not on screen yet"))
            else -> json(JSONObject().put("error", found.removePrefix("error: ")))
        }
    }

    private fun handleClipboard(session: IHTTPSession): Response {
        val clipboard = context.getSystemService(Context.CLIPBOARD_SERVICE) as android.content.ClipboardManager

        // POST {"text": "..."} -> put text on this phone's clipboard (laptop -> phone sync).
        // Writing the clipboard from the background is allowed on Android.
        if (session.method == Method.POST) {
            val text = readBody(session).optString("text", "")
            if (text.isEmpty()) return json(JSONObject().put("error", "empty text"), Response.Status.BAD_REQUEST)
            android.os.Handler(android.os.Looper.getMainLooper()).post {
                clipboard.setPrimaryClip(android.content.ClipData.newPlainText("Jarvis", text))
            }
            return json(JSONObject().put("ok", true))
        }

        // GET: honest limitation — Android 10+ blocks background apps (including a
        // foreground service like this one) from READING the clipboard unless the app
        // has focus, so this often returns empty. Phone -> laptop sync therefore uses the
        // "Send to Jarvis" share / text-selection action instead (ShareReceiverActivity).
        val text = if (clipboard.hasPrimaryClip()) {
            clipboard.primaryClip?.getItemAt(0)?.text?.toString() ?: ""
        } else ""
        return json(JSONObject().put("text", text))
    }

    private fun handleScreenStatus(): Response {
        return json(
            JSONObject()
                .put("sharing", ScreenShareState.sharing)
                .put("width", ScreenShareState.width)
                .put("height", ScreenShareState.height)
        )
    }

    private val needsAccessibility =
        "The phone's accessibility blocker is off. Turn on Jarvis night lock in Accessibility (Night Lock section) first."

    private fun handleLock(): Response {
        val svc = NightLockService.instance ?: return json(JSONObject().put("error", needsAccessibility))
        return if (svc.lockScreen()) {
            json(JSONObject().put("ok", true).put("message", "Phone screen locked."))
        } else {
            json(JSONObject().put("error", "This phone couldn't lock the screen. Android 9 or newer is needed."))
        }
    }

    private fun handlePower(): Response {
        val svc = NightLockService.instance ?: return json(JSONObject().put("error", needsAccessibility))
        return if (svc.powerMenu()) {
            json(JSONObject().put("ok", true).put("message", "Power menu opened on your phone. Tap Power off there."))
        } else {
            json(JSONObject().put("error", "This phone couldn't open the power menu. Android 9 or newer is needed."))
        }
    }

    /** True while the phone's screen is locked. The laptop never taps on a locked phone. */
    private fun phoneLocked(): Boolean =
        context.getSystemService(KeyguardManager::class.java)?.isKeyguardLocked == true

    private val lockedMsg =
        "Your phone is locked. Unlock it yourself first; the laptop can't unlock it."

    /**
     * Taps a point on the screen. Body: {"fx": 0.5, "fy": 0.8} as fractions of the screen (what the
     * laptop's mirror sends), or {"x": 540, "y": 1200} in pixels.
     */
    private fun handleTap(session: IHTTPSession): Response {
        val svc = NightLockService.instance ?: return json(JSONObject().put("error", needsAccessibility))
        if (phoneLocked()) return json(JSONObject().put("error", lockedMsg))
        val b = readBody(session)
        val m = context.resources.displayMetrics
        val x: Float
        val y: Float
        if (b.has("fx")) {
            val fx = b.optDouble("fx", -1.0)
            val fy = b.optDouble("fy", -1.0)
            if (fx < 0 || fy < 0 || fx > 1 || fy > 1) {
                return json(JSONObject().put("error", "Give fx and fy between 0 and 1."))
            }
            x = (fx * m.widthPixels).toFloat()
            y = (fy * m.heightPixels).toFloat()
        } else {
            val px = b.optDouble("x", -1.0)
            val py = b.optDouble("y", -1.0)
            if (px < 0 || py < 0) return json(JSONObject().put("error", "Give x and y in pixels."))
            x = px.toFloat()
            y = py.toFloat()
        }
        return if (svc.tap(x, y)) {
            json(JSONObject().put("ok", true).put("message", "Tapped on your phone."))
        } else {
            json(JSONObject().put("error", "This phone couldn't tap. Android 7 or newer is needed."))
        }
    }

    /**
     * Swipes. Body: {"fx1", "fy1", "fx2", "fy2", "ms"} as fractions of the screen (a drag on the
     * laptop's mirror), or {"dir": "up" | "down" | "left" | "right"} for a swipe across the middle.
     */
    private fun handleSwipe(session: IHTTPSession): Response {
        val svc = NightLockService.instance ?: return json(JSONObject().put("error", needsAccessibility))
        if (phoneLocked()) return json(JSONObject().put("error", lockedMsg))
        val b = readBody(session)
        val m = context.resources.displayMetrics
        val w = m.widthPixels.toFloat()
        val h = m.heightPixels.toFloat()
        val pts: FloatArray
        if (b.has("fx1")) {
            val f = doubleArrayOf(
                b.optDouble("fx1", -1.0), b.optDouble("fy1", -1.0),
                b.optDouble("fx2", -1.0), b.optDouble("fy2", -1.0)
            )
            if (f.any { it < 0 || it > 1 }) {
                return json(JSONObject().put("error", "Give fx1, fy1, fx2 and fy2 between 0 and 1."))
            }
            pts = floatArrayOf((f[0] * w).toFloat(), (f[1] * h).toFloat(), (f[2] * w).toFloat(), (f[3] * h).toFloat())
        } else {
            val cx = w / 2f
            val cy = h / 2f
            pts = when (b.optString("dir", "")) {
                "up" -> floatArrayOf(cx, h * 0.8f, cx, h * 0.2f)
                "down" -> floatArrayOf(cx, h * 0.2f, cx, h * 0.8f)
                "left" -> floatArrayOf(w * 0.8f, cy, w * 0.2f, cy)
                "right" -> floatArrayOf(w * 0.2f, cy, w * 0.8f, cy)
                else -> return json(JSONObject().put("error", "Say up, down, left or right."))
            }
        }
        val ms = b.optLong("ms", 300L).coerceIn(80L, 2000L)
        return if (svc.swipe(pts[0], pts[1], pts[2], pts[3], ms)) {
            json(JSONObject().put("ok", true).put("message", "Swiped on your phone."))
        } else {
            json(JSONObject().put("error", "This phone couldn't swipe. Android 7 or newer is needed."))
        }
    }

    /** Presses Back, Home or Recents. Body: {"action": "back" | "home" | "recents"}. */
    private fun handleNav(session: IHTTPSession): Response {
        val svc = NightLockService.instance ?: return json(JSONObject().put("error", needsAccessibility))
        val action = readBody(session).optString("action", "")
        return if (svc.navigate(action)) {
            json(JSONObject().put("ok", true).put("message", "Pressed $action."))
        } else {
            json(JSONObject().put("error", "Say back, home or recents."))
        }
    }

    /** Every app that has an icon on the home screen, sorted by name. */
    private fun handleApps(): Response {
        val pm = context.packageManager
        val launcher = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER)
        val apps = pm.queryIntentActivities(launcher, 0)
            .map { it.loadLabel(pm).toString() to it.activityInfo.packageName }
            .distinctBy { it.second }
            .sortedBy { it.first.lowercase() }
        val list = JSONArray()
        for ((name, pkg) in apps) {
            list.put(JSONObject().put("name", name).put("package", pkg))
        }
        return json(JSONObject().put("count", apps.size).put("apps", list))
    }

    /**
     * Long-poll: the laptop asks for a frame newer than ?after=<id>, we hold the request
     * (up to 2s) until one exists. Only ever runs while the laptop's viewer window is open.
     */
    private fun handleScreenFrame(session: IHTTPSession): Response {
        if (!ScreenShareState.sharing) {
            return json(
                JSONObject().put("error", "Screen sharing isn't started on the phone."),
                Response.Status.BAD_REQUEST
            )
        }
        val params = session.parms
        params["q"]?.toIntOrNull()?.let { ScreenShareState.quality = it.coerceIn(20, 90) }
        params["fps"]?.toIntOrNull()?.let { ScreenShareState.fps = it.coerceIn(1, 20) }
        val after = params["after"]?.toLongOrNull() ?: -1L

        ScreenShareState.lastRequestMs = SystemClock.elapsedRealtime()
        val frame = ScreenShareState.awaitFrame(after, 2000L)
        ScreenShareState.lastRequestMs = SystemClock.elapsedRealtime()

        if (frame == null) {
            return newFixedLengthResponse(Response.Status.NO_CONTENT, "text/plain", "")
        }
        val bytes = frame.second
        val response = newFixedLengthResponse(
            Response.Status.OK, "image/jpeg", ByteArrayInputStream(bytes), bytes.size.toLong()
        )
        response.addHeader("X-Frame-Id", frame.first.toString())
        response.addHeader("Cache-Control", "no-store")
        return response
    }
}
