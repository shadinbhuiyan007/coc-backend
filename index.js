
import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = process.env.PORT || 3000;

// Supercell Clash of Clans API token (Railway Variables থেকে আসবে)
const COC_TOKEN = process.env.COC_TOKEN;

/**
 * 🔍 Railway outbound IP log
 * এইটা শুধু একবার startup এ রান হবে
 */
(async () => {
  try {
    const r = await fetch("https://api.ipify.org?format=json");
    const data = await r.json();
    console.log("OUTBOUND_IP:", data.ip);
  } catch (e) {
    console.log("IP_CHECK_FAILED");
  }
})();

/**
 * ✅ Health check
 */
app.get("/", (req, res) => {
  res.send("COC backend running");
});

/**
 * 🏰 Clan info endpoint
 * Usage: /clan/CLANTAG   (# বাদ দিয়ে)
 */
app.get("/clan/:tag", async (req, res) => {
  try {
    if (!COC_TOKEN) {
      return res.status(500).json({ error: "COC_TOKEN not set" });
    }

    const tag = encodeURIComponent("#" + req.params.tag.toUpperCase());

    const r = await fetch(
      `https://api.clashofclans.com/v1/clans/${tag}`,
      {
        headers: {
          Authorization: `Bearer ${COC_TOKEN}`,
          Accept: "application/json"
        }
      }
    );

    const data = await r.json();

    // Supercell API error forward
    if (!r.ok) {
      return res.status(r.status).json(data);
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * 🚀 Start server
 */
app.listen(PORT, () => {
  console.log("Server started on port", PORT);
});
