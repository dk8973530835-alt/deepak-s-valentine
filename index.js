const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());

// ====== Personalization ======
const FROM_NAME = "Deepak";
const TO_NAME = "Shana";

// Secret code Shana can type to unlock a hidden message
const LOVE_CODE = "I love you";

// Admin key so only you can view responses
const ADMIN_KEY = "deepak-admin-123";

// In-memory responses (resets when server restarts)
const responses = [];

// ✅ IMPORTANT: your real folder is public_html
const PUBLIC_DIR = path.join(__dirname, "public_html");

// Serve your existing frontend files (index.html, css, images, etc.)
app.use(express.static(PUBLIC_DIR));

// Root route serves your real index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, "index.html"));
});

// Health check
app.get("/health", (req, res) => res.send("OK"));

// ====== Creative Valentine API ======
app.get("/api/valentine", (req, res) => {
  res.json({
    from: FROM_NAME,
    to: TO_NAME,
    headline: `Hey ${TO_NAME} 💘`,
    sub: `Wonder what is this  😌`,
    lines: [
      ` it's me your panda. I made this link because I wanted to ask you something and tell you something.`,
      "This website is powered by: love + romance + bad jokes .",
      "If you're smiling right now… that’s the server working perfectly 😏"
    ],
    loveCodeHint: "Secret code hint: tell I love you 😉"
  });
});

// Unlock endpoint (backend verifies the code)
app.post("/api/unlock", (req, res) => {
  const code = String(req.body?.code || "").trim().toLowerCase();

  if (code === LOVE_CODE.toLowerCase()) {
    return res.json({
      ok: true,
      unlockedTitle: "Unlocked 🔓💖",
      unlockedMessage:
        `Shana… you’re my evrything.\n` +
        `I love your vibe, your smile, and how you make me feel those days.\n` +
        `juz wanted to tell you that I'm missing you😌`
    });
  }

  res.status(401).json({ ok: false, error: "Wrong code 😭 Try again." });
});

// Record her response
app.post("/api/respond", (req, res) => {
  const choice = String(req.body?.choice || "");
  const allowed = ["YES", "MAYBE"];

  if (!allowed.includes(choice)) {
    return res.status(400).json({ ok: false, error: "Invalid choice" });
  }

  responses.push({
    choice,
    time: new Date().toISOString(),
    userAgent: req.headers["user-agent"] || "unknown"
  });

  res.json({
    ok: true,
    reply:
      choice === "YES"
        ? "YAY 😭💖 Deepak is doing the happy dance right now."
        : "Okay 😌 Deepak will win you over with snacks + hugs."
  });
});

// Admin view (Deepak only)
app.get("/api/admin/responses", (req, res) => {
  const key = req.query.key;
  if (key !== ADMIN_KEY) return res.status(403).json({ ok: false, error: "Nope 😌" });

  res.json({ ok: true, count: responses.length, responses });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Running: http://localhost:${PORT}`));

