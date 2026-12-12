package com.jarvis.control

import android.annotation.SuppressLint
import android.app.Activity
import android.graphics.Color
import android.os.Bundle
import android.view.WindowManager
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient

/**
 * DOWNTOWN, the open-world game in the Arcade: walk, drive and shoot in a city. The game is a web page
 * bundled in assets/city (three.js). It runs in a WebView and only loads its own files: nothing here uses the network.
 */
class CityActivity : Activity() {

    private var web: WebView? = null

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = Color.parseColor("#05080B")
        window.navigationBarColor = Color.parseColor("#05080B")
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)

        val view = WebView(this).apply {
            setBackgroundColor(Color.parseColor("#05080B"))
            settings.javaScriptEnabled = true
            settings.allowFileAccess = true          // the game's files are inside this app
            settings.allowContentAccess = false
            settings.domStorageEnabled = false
            settings.mediaPlaybackRequiresUserGesture = true
            webChromeClient = WebChromeClient()
            webViewClient = object : WebViewClient() {
                // stay on the game page: any link or redirect to somewhere else is ignored
                override fun shouldOverrideUrlLoading(view: WebView?, request: WebResourceRequest?): Boolean = true
            }
            loadUrl("file:///android_asset/city/index.html")
        }
        setContentView(view)
        web = view
    }

    override fun onResume() {
        super.onResume()
        web?.onResume()
    }

    override fun onPause() {
        web?.onPause()
        super.onPause()
    }

    override fun onDestroy() {
        web?.destroy()
        web = null
        super.onDestroy()
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        val w = web
        if (w != null && w.canGoBack()) w.goBack() else super.onBackPressed()
    }
}
