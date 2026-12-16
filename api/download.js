const redis = require("./_redis");

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).end();
  try {
    const ip = (req.headers["x-forwarded-for"] || "unknown").split(",")[0].trim();
    const failKey = `fail:${ip}`;
    const fails = parseInt(await redis("GET", failKey)) || 0;
    if (fails >= 5) return res.status(429).json({ error: "Too many wrong PINs. Try again in 10 minutes." });

    const pin = String((req.body || {}).pin || "");
    if (!/^\d{4}$/.test(pin)) return res.status(400).json({ error: "Enter a 4-digit PIN" });

    const raw = await redis("GET", `pin:${pin}`);
    let meta = raw && JSON.parse(raw);
    const once = !meta || meta.settings.once !== false;
    // one-time jobs are deleted atomically as they are read
    if (meta && once && !(await redis("GETDEL", `pin:${pin}`))) meta = null;
    if (!meta) {
      await redis("INCR", failKey);
      await redis("EXPIRE", failKey, 600);
      return res.status(404).json({ error: "Invalid or expired PIN" });
    }
    const files = [];
    for (let n = 0; n < meta.count; n++) {
      const f = await redis(once ? "GETDEL" : "GET", `pin:${pin}:f${n}`);
      if (f) files.push(JSON.parse(f));
    }
    res.json({ settings: meta.settings, files });
  } catch (e) {
    res.status(500).json({ error: "Server error: " + e.message });
  }
};
