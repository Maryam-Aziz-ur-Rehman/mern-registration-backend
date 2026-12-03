const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const validateRegistration = require("../middleware/validateRegistration");

const router = express.Router();

// All registered names in order of joining (seat #1, #2, ...)
async function getMembers() {
  const list = await User.find().sort({ createdAt: 1 }).limit(500).select("fullName -_id");
  return list.map((u) => u.fullName);
}

// POST /api/register  -> saves user, returns seat number + list of members
router.post("/register", validateRegistration, async (req, res, next) => {
  try {
    const { fullName, email, phone, interest, password } = req.body;

    const exists = await User.findOne({ email: email.toLowerCase().trim() });
    if (exists)
      return res.status(409).json({ message: "This email is already registered." });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ fullName, email, phone, interest, password: hashed });
    const number = await User.countDocuments();
    const members = await getMembers();

    res.status(201).json({
      message: "Registered successfully",
      user: { id: user._id, fullName: user.fullName, email: user.email, number },
      members,
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/check  -> "Already registered" button: verifies email + password
router.post("/check", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "Enter your email and password." });

    const user = await User.findOne({ email: String(email).toLowerCase().trim() });
    const ok = user && (await bcrypt.compare(password, user.password));
    if (!ok) return res.status(401).json({ message: "Email or password is incorrect." });

    const number = await User.countDocuments({ createdAt: { $lte: user.createdAt } });
    const members = await getMembers();

    res.json({
      message: "Welcome back",
      user: { id: user._id, fullName: user.fullName, email: user.email, number },
      members,
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/stats  -> public: only the numbers, never the names
router.get("/stats", async (req, res, next) => {
  try {
    const total = await User.countDocuments();
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const today = await User.countDocuments({ createdAt: { $gte: startOfDay } });
    res.json({ total, today });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
