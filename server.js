// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// ================== /api/llm (proxy Gemini) ==================
app.post("/api/llm", async (req, res) => {
  try {
    const { messages } = req.body;

    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: messages.map((m) => {
            let role = "user";
            if (m.role === "assistant") role = "model";
            if (m.role === "system") role = "user"; // Gemini no soporta "system"
            return { role, parts: [{ text: m.content }] };
          }),
        }),
      }
    );

    const data = await r.json();
    console.log("Gemini raw:", JSON.stringify(data, null, 2));

    let text = "Error: no response";
    if (data?.candidates?.length > 0) {
      const parts = data.candidates[0]?.content?.parts;
      if (parts && parts.length > 0 && parts[0].text) {
        text = parts[0].text;
      } else {
        text = JSON.stringify(data.candidates[0]); // fallback: muestra algo
      }
    }

    res.json({ text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error en el LLM" });
  }
});

// ================== /api/favorites ==================
const favorites = {}; // { userId: Set() }

function ensureUser(userId) {
  if (!favorites[userId]) favorites[userId] = new Set();
  return favorites[userId];
}

// GET favoritos
app.get("/api/favorites", (req, res) => {
  const userId = req.query.userId || "demo";
  const favs = Array.from(ensureUser(userId));
  res.json({ favorites: favs });
});

// POST agregar favorito
app.post("/api/favorites", (req, res) => {
  const { userId = "demo", name } = req.body;
  if (!name) return res.status(400).json({ error: "Falta nombre" });

  ensureUser(userId).add(name.toLowerCase());
  res.json({ ok: true, favorites: Array.from(favorites[userId]) });
});

// DELETE eliminar favorito
app.delete("/api/favorites", (req, res) => {
  const { userId = "demo", name } = req.body;
  if (!name) return res.status(400).json({ error: "Falta nombre" });

  ensureUser(userId).delete(name.toLowerCase());
  res.json({ ok: true, favorites: Array.from(favorites[userId]) });
});

// ================== Start server ==================
const PORT = process.env.PORT || 8787;
app.listen(PORT, () => {
  console.log(`✅ Backend corriendo en http://localhost:${PORT}`);
});
