import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = process.env.PORT || 3000;

const COC_TOKEN = process.env.COC_TOKEN;

app.get("/", (req, res) => {
  res.send("COC backend running");
});

app.get("/clan/:tag", async (req, res) => {
  try {
    const tag = encodeURIComponent("#" + req.params.tag);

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
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log("Server started");
});
