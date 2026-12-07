package com.jarvis.control

import java.net.DatagramPacket
import java.net.DatagramSocket
import java.net.InetAddress

/**
 * Wake-on-LAN: wakes the laptop from sleep. The phone sends a "magic packet" (six 0xFF bytes, then the laptop's
 * network-card address sixteen times) as a UDP broadcast on the home WiFi. The laptop's cable card listens for it
 * while the laptop sleeps, if Wake-on-LAN is on in its BIOS and on the card. A broadcast never crosses a router,
 * so this only works while the phone is on the same network as the laptop.
 */
object WakeOnLan {

    private val MAC = Regex(
        "^([0-9a-fA-F]{2})[:-]?([0-9a-fA-F]{2})[:-]?([0-9a-fA-F]{2})[:-]?" +
            "([0-9a-fA-F]{2})[:-]?([0-9a-fA-F]{2})[:-]?([0-9a-fA-F]{2})$",
    )

    /** "AA-BB-CC-DD-EE-FF" or "aabbccddeeff" becomes "aa:bb:cc:dd:ee:ff". Empty when it is not a MAC address. */
    fun normMac(raw: String): String {
        val m = MAC.matchEntire(raw.trim()) ?: return ""
        val mac = m.groupValues.drop(1).joinToString(":") { it.lowercase() }
        return if (mac == "00:00:00:00:00:00" || mac == "ff:ff:ff:ff:ff:ff") "" else mac
    }

    /** The broadcasts to try: the whole local network, plus the home network's own broadcast address, since some
     *  WiFi routers drop the first one. [near] is the laptop's last known address. */
    fun targets(near: String): List<String> {
        val out = mutableListOf("255.255.255.255")
        val o = near.trim().split(".").mapNotNull { it.toIntOrNull() }
        if (o.size == 4 && o.all { it in 0..255 }) {
            val homeNet = o[0] == 10 || (o[0] == 172 && o[1] in 16..31) || (o[0] == 192 && o[1] == 168)
            if (homeNet) out.add("${o[0]}.${o[1]}.${o[2]}.255")
        }
        return out
    }

    /** Sends the packet three times to ports 9 and 7 of each target. Returns (it left the phone, a message). */
    fun send(mac: String, targets: List<String>): Pair<Boolean, String> {
        val clean = normMac(mac)
        if (clean.isEmpty()) return false to "I don't know your laptop's network card yet."
        val body = clean.split(":").map { it.toInt(16).toByte() }
        val packet = ByteArray(6) { 0xFF.toByte() } + ByteArray(16 * 6) { body[it % 6] }
        var sent = 0
        var last = ""
        repeat(3) {
            for (target in targets) {
                for (port in intArrayOf(9, 7)) {
                    try {
                        DatagramSocket().use { s ->
                            s.broadcast = true
                            s.send(DatagramPacket(packet, packet.size, InetAddress.getByName(target), port))
                        }
                        sent++
                    } catch (e: Exception) {
                        last = e.message ?: e.javaClass.simpleName
                    }
                }
            }
        }
        if (sent == 0) return false to "The wake-up packet couldn't be sent (${last.ifEmpty { "no network" }})."
        return true to "Sent the wake-up packet to your laptop."
    }
}
