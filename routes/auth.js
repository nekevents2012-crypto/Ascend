const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

// POST /api/auth/register
router.post("/register", async (req, res) => {
  try {
    const { username, password, inviteCode } = req.body || {};

    if (!username || !password || !inviteCode) {
      return res.status(400).json({ error: "Username, password and invite code are required." });
    }
    if (inviteCode !== process.env.REGISTER_CODE) {
      return res.status(403).json({ error: "Invalid invite code." });
    }
    if (password.length < 8) {
      return res.status(400).json({ error: "Password must be at least 8 characters." });
    }

    const existing = await User.findOne({ username: username.trim() });
    if (existing) {
      return res.status(409).json({ error: "That username is already taken." });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ username: username.trim(), passwordHash });

    req.session.userId = user._id.toString();
    res.json({ ok: true, user: { id: user._id, username: user.username, isAdmin: user.isAdmin } });
  } catch (err) {
    console.error("[AUTH] register error:", err.message);
    res.status(500).json({ error: "Registration failed. Try again." });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body || {};
    if (!username || !password) {
      return res.status(400).json({ error: "Username and password are required." });
    }

    const user = await User.findOne({ username: username.trim() });
    if (!user) {
      return res.status(401).json({ error: "Invalid username or password." });
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return res.status(401).json({ error: "Invalid username or password." });
    }

    req.session.userId = user._id.toString();
    res.json({ ok: true, user: { id: user._id, username: user.username, isAdmin: user.isAdmin } });
  } catch (err) {
    console.error("[AUTH] login error:", err.message);
    res.status(500).json({ error: "Login failed. Try again." });
  }
});

// POST /api/auth/logout
router.post("/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("ascend.sid");
    res.json({ ok: true });
  });
});

// GET /api/auth/me
router.get("/me", async (req, res) => {
  if (!req.session.userId) return res.json({ user: null });
  try {
    const user = await User.findById(req.session.userId).select("-passwordHash");
    if (!user) return res.json({ user: null });
    res.json({
      user: { id: user._id, username: user.username, isAdmin: user.isAdmin }
    });
  } catch {
    res.json({ user: null });
  }
});

module.exports = router;