const redis = require("./_redis");

const pick = (v, list, d) => (list.includes(v) ? v : d);

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).end();
  try {
    const { files, settings = {}, minutes } = req.body || {};
    if (!Array.isArray(files) || files.length < 1 || files.length > 5)
      return res.status(400).json({ error: "Add 1 to 5 files" });
    let total = 0;
    for (const f of files) {
      if (!f.name || !f.data) return res.status(400).json({ error: "Bad file" });
      if (f.data.length > 900000) return res.status(413).json({ error: `${f.name} is too large (max ~650 KB)` });
      total += f.data.length;
    }
    if (total > 4000000) return res.status(413).json({ error: "Files are too large in total" });

    const clean = {
      kind: pick(settings.kind, ["document", "cnic", "photo", "share"], "document"),
      copies: Math.min(Math.max(parseInt(settings.copies) || 1, 1), 50),
      color: pick(settings.color, ["color", "bw"], "bw"),
      paper: pick(settings.paper, ["A4", "Letter", "Legal"], "A4"),
      once: settings.once !== false,
      sides: pick(settings.sides, ["single", "double"], "single"),
    };
    const ttl = Math.min(Math.max(parseInt(minutes) || 30, 1), 120) * 60;
    const meta = JSON.stringify({
      settings: clean,
      count: files.length,
    });

    for (let i = 0; i < 20; i++) {
      const pin = String(Math.floor(Math.random() * 10000)).padStart(4, "0");
      const ok = await redis("SET", `pin:${pin}`, meta, "NX", "EX", ttl);
      if (ok !== "OK") continue;
      for (let n = 0; n < files.length; n++) {
        const f = files[n];
        await redis("SET", `pin:${pin}:f${n}`, JSON.stringify({ name: f.name, type: f.type, data: f.data }), "EX", ttl);
      }
      return res.json({ pin, expiresInSeconds: ttl });
    }
    res.status(503).json({ error: "Busy, try again" });
  } catch (e) {
    res.status(500).json({ error: "Server error: " + e.message });
  }
};
