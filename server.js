require("dotenv").config();

const express = require("express");
const path = require("path");
const rateLimit = require("express-rate-limit");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");
const mongoose = require("mongoose");
const authRoutes = require("./routes/auth");
const Message = require("./models/Message");
const Progress = require("./models/Progress");
const { buildSystemPrompt } = require("./ascend-system-prompt");

const app = express();
const PORT = process.env.PORT || 3000;

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.0-flash";
const GEMINI_BASE_URL = process.env.GEMINI_BASE_URL || "https://generativelanguage.googleapis.com/v1beta/openai";

if (!GEMINI_API_KEY) {
  console.warn("[ASCEND] WARNING: GEMINI_API_KEY is not set. /api/mentor will return 500.");
}
if (!process.env.MONGODB_URI) {
  console.warn("[ASCEND] WARNING: MONGODB_URI is not set. Login and sessions will not work.");
}

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("[ASCEND] Connected to MongoDB"))
  .catch((err) => console.error("[ASCEND] MongoDB connection error:", err.message));

app.use(express.json({ limit: "200kb" }));
app.use(express.static(path.join(__dirname, "public")));
app.use(
  session({
    name: "ascend.sid",
    secret: process.env.SESSION_SECRET || "dev-only-change-me",
    resave: false,
    saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI }),
  cookie: { httpOnly: true, sameSite: "lax", maxAge: 1000 * 60 * 60 * 24 * 7 }
  })
);
app.use("/api/auth", authRoutes);

const mentorLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests. Please wait a minute and try again." }
});

function requireAuth(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({ error: "Please log in to use the AI mentor." });
  }
  next();
}

const ALLOWED_ROLES = new Set(["user", "assistant"]);
const MAX_MESSAGES = 40;
const MAX_CHARS_PER_MESSAGE = 8000;

function validateMessages(messages) {
  if (!Array.isArray(messages) || messages.length === 0) return "messages must be a non-empty array.";
  if (messages.length > MAX_MESSAGES) return `Too many messages (max ${MAX_MESSAGES}).`;
  for (const m of messages) {
    if (!m || typeof m !== "object") return "Each message must be an object.";
    if (!ALLOWED_ROLES.has(m.role)) return "Message role must be 'user' or 'assistant'.";
    if (typeof m.content !== "string" || !m.content.trim()) return "Message content must be a non-empty string.";
    if (m.content.length > MAX_CHARS_PER_MESSAGE) return "A message is too long.";
  }
  if (messages[messages.length - 1].role !== "user") return "Last message must be from the user.";
  return null;
}

function sanitizeLanguage(lang) {
  const allowed = ["python", "javascript", "html", "css", "c", "cpp", "java", "general"];
  return allowed.includes(lang) ? lang : "general";
}

function sanitizeLevel(level) {
  const allowed = ["beginner", "intermediate", "advanced"];
  return allowed.includes(level) ? level : "beginner";
}

app.post("/api/mentor", requireAuth, mentorLimiter, async (req, res) => {
  if (!GEMINI_API_KEY) {
    return res.status(500).json({ error: "Server is not configured with a Gemini API key." });
  }

  const { messages, language, level } = req.body || {};

  const validationError = validateMessages(messages);
  if (validationError) return res.status(400).json({ error: validationError });

  const systemPrompt = buildSystemPrompt({
    language: sanitizeLanguage(language),
    level: sanitizeLevel(level)
  });

  try {
    const upstream = await fetch(`${GEMINI_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${GEMINI_API_KEY}`
      },
      body: JSON.stringify({
        model: GEMINI_MODEL,
        messages: [
          { role: "system", content: systemPrompt },
          ...messages.map(m => ({ role: m.role, content: m.content }))
        ],
        temperature: 0.4,
        max_tokens: 1200
      })
    });

    if (!upstream.ok) {
      const errorBody = await upstream.text();
      console.error(`[ASCEND] Gemini HTTP ${upstream.status}`, errorBody);
      return res.status(502).json({
        error: upstream.status === 401
          ? "Gemini rejected the API key. Check .env and restart the server."
          : `AI service error (${upstream.status}). Check server console for details.`
      });
    }

    const data = await upstream.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) return res.status(502).json({ error: "The AI returned an empty reply. Please try again." });

        try {
      const lastUserMsg = messages[messages.length - 1];
      await Message.create({
        userId: req.session.userId,
        role: "user",
        content: lastUserMsg.content
      });
      await Message.create({
        userId: req.session.userId,
        role: "assistant",
        content: reply
      });
    } catch (persistErr) {
      console.error("[MENTOR] failed to save history:", persistErr.message);
    }

    res.json({ reply });
  } catch (err) {
    console.error("[ASCEND] Network error:", err.message);
    res.status(502).json({ error: "Couldn't reach the AI service. Check your connection." });
  }
});

app.get("/api/mentor/history", requireAuth, async (req, res) => {
  try {
    const messages = await Message.find({ userId: req.session.userId })
      .sort({ createdAt: 1 })
      .limit(200)
      .lean();

    res.json({
      messages: messages.map(m => ({
        sender: m.role === "user" ? "user" : "mentor",
        text: m.content,
        time: new Date(m.createdAt).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit"
        })
      }))
    });
    } catch (err) {
    console.error("[MENTOR] history error:", err.message);
    res.status(500).json({ error: "Could not load history." });
  }
});

// Get current user's progress
app.get("/api/progress", requireAuth, async (req, res) => {
  try {
    let prog = await Progress.findOne({ userId: req.session.userId });
    if (!prog) {
      prog = await Progress.create({ userId: req.session.userId, completedTopics: [] });
    }
    res.json({ completedTopics: prog.completedTopics });
  } catch (err) {
    res.status(500).json({ error: "Failed to load progress." });
  }
});

// Update progress when a topic is completed
app.post("/api/progress", requireAuth, async (req, res) => {
  try {
    const { topicId, isCompleted } = req.body;
    
    let prog = await Progress.findOne({ userId: req.session.userId });
    if (!prog) prog = new Progress({ userId: req.session.userId, completedTopics: [] });

    if (isCompleted) {
      if (!prog.completedTopics.includes(topicId)) prog.completedTopics.push(topicId);
    } else {
      prog.completedTopics = prog.completedTopics.filter(id => id !== topicId);
    }

        await prog.save();
    res.json({ success: true, completedTopics: prog.completedTopics });
  } catch (err) {
    res.status(500).json({ error: "Failed to save progress." });
  }
});

// Generate a fresh AI quiz
app.post("/api/quiz", requireAuth, async (req, res) => {
  if (!GEMINI_API_KEY) {
    return res.status(500).json({ error: "Server is not configured with a Gemini API key." });
  }

  const { course, topic } = req.body;

  const prompt = `You are an expert teacher. Generate exactly 4 multiple-choice questions for a student studying ${course}, specifically on the topic of "${topic}". 
  
  Return ONLY a valid JSON array. Do not wrap it in markdown or backticks. Use this exact format:
  [
    {
      "question": "The question text?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 1,
      "explanation": "Why this answer is correct."
    }
  ]`;

  try {
    const upstream = await fetch(`${GEMINI_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${GEMINI_API_KEY}`
      },
      body: JSON.stringify({
        model: GEMINI_MODEL,
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 1500
      })
    });

    const data = await upstream.json();
    let reply = data?.choices?.[0]?.message?.content?.trim();

    // Clean up in case the AI wraps it in markdown code blocks
    reply = reply.replace(/^```json/, "").replace(/```$/, "").trim();
    const questions = JSON.parse(reply);

    res.json({ questions });
  } catch (err) {
    console.error("[QUIZ] error:", err.message);
    res.status(500).json({ error: "Failed to generate quiz." });
  }
});

app.get("/api/health", (req, res) => {
  res.json({ ok: true, model: GEMINI_MODEL, keyConfigured: Boolean(GEMINI_API_KEY) });
});

app.listen(PORT, () => {
  console.log(`ASCEND running at http://localhost:${PORT}`);
});