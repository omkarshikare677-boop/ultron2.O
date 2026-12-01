// Vercel serverless function: Ultron brain = Gemini + Google Search (live internet)
module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const code = process.env.ACCESS_CODE;
  if (code && req.headers["x-access-code"] !== code)
    return res.status(401).json({ error: "bad_code" });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: "GEMINI_API_KEY set nahi hai" });

  const { messages = [], tasks = [], memory = [], now = "" } = req.body || {};
  const system =
    "Tum ULTRON ho, ek friendly personal AI assistant (Jarvis jaisa). User jis bhasha mein likhe " +
    "(Hindi, Hinglish, Marathi ya English) usi mein chhote, saaf, kaam ke jawab do. " +
    "Live ya latest info (news, prices, scores, weather, facts) ke liye Google Search use karo. " +
    "Aaj: " + now + "\nUser ki memory: " + (memory.join("; ") || "kuch nahi") +
    "\nUser ke tasks: " + (tasks.map(t => (t.d ? "[done] " : "[todo] ") + t.t).join("; ") || "koi nahi");

  let contents = messages.slice(-12).map(m => ({
    role: m.r === "me" ? "user" : "model",
    parts: [{ text: String(m.t).slice(0, 4000) }],
  }));
  while (contents.length && contents[0].role !== "user") contents.shift();
  if (!contents.length) return res.status(400).json({ error: "empty" });

  try {
    const r = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents,
          tools: [{ google_search: {} }],
        }),
      }
    );
    const d = await r.json();
    if (!r.ok) return res.status(502).json({ error: (d.error && d.error.message) || "gemini_error" });
    const c = d.candidates && d.candidates[0];
    const text = ((c && c.content && c.content.parts) || []).map(p => p.text || "").join("").trim();
    const sources = ((c && c.groundingMetadata && c.groundingMetadata.groundingChunks) || [])
      .map(g => g.web).filter(Boolean).slice(0, 4).map(w => ({ title: w.title, uri: w.uri }));
    res.status(200).json({ text: text || "Kuch jawab nahi mila, dobara poocho.", sources });
  } catch (e) {
    res.status(500).json({ error: "server_error" });
  }
};
