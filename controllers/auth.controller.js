const jwt  = require('jsonwebtoken');
const User = require('../models/User');

// ── Generate JWT ──────────────────────────────────────────────────────────────

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '30d',
  });

// ── POST /api/auth/register ───────────────────────────────────────────────────

const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    }

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) {
      return res.status(400).json({ message: 'An account with this email already exists.' });
    }

    const user = await User.create({ name, email, password });

    res.status(201).json({
      message: 'Account created successfully.',
      token:   generateToken(user._id),
      user:    user.toSafeObject(),
    });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/auth/login ──────────────────────────────────────────────────────

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Incorrect email or password.' });
    }

    res.json({
      token: generateToken(user._id),
      user:  user.toSafeObject(),
    });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/auth/google ─────────────────────────────────────────────────────
// Flutter app sends a Firebase ID token.
// Middleware already verified it and attached req.user.
// We just return a JWT so the app can use it for subsequent requests.

const googleAuth = async (req, res, next) => {
  try {
    const user = req.user;
    res.json({
      token: generateToken(user._id),
      user:  user.toSafeObject(),
    });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/auth/me ──────────────────────────────────────────────────────────

const getMe = async (req, res) => {
  res.json({ user: req.user.toSafeObject() });
};

// ── PUT /api/auth/me ──────────────────────────────────────────────────────────

const updateMe = async (req, res, next) => {
  try {
    const { name, email } = req.body;
    const user = await User.findById(req.user._id);

    if (name)  user.name  = name.trim();
    if (email && !user.isGoogleUser) {
      const taken = await User.findOne({
        email: email.toLowerCase(),
        _id:   { $ne: user._id },
      });
      if (taken) return res.status(400).json({ message: 'Email already in use.' });
      user.email = email.toLowerCase();
    }

    await user.save();
    res.json({ user: user.toSafeObject() });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login, googleAuth, getMe, updateMe };