const jwt    = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { User } = require('../models');

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '30d',
  });

const safeUser = (user) => ({
  id:        user.id,
  name:      user.name,
  email:     user.email,
  createdAt: user.createdAt,
});

// POST /api/auth/register
const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ message: 'All fields are required.' });
    if (password.length < 6)
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });

    const exists = await User.findOne({ where: { email: email.toLowerCase() } });
    if (exists)
      return res.status(400).json({ message: 'An account with this email already exists.' });

    const hashed = await bcrypt.hash(password, 12);
    const user   = await User.create({ name, email: email.toLowerCase(), password: hashed });

    res.status(201).json({
      message: 'Account created successfully.',
      token:   generateToken(user.id),
      user:    safeUser(user),
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: 'Email and password are required.' });

    const user = await User.findOne({ where: { email: email.toLowerCase() } });
    if (!user)
      return res.status(401).json({ message: 'Incorrect email or password.' });

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(401).json({ message: 'Incorrect email or password.' });

    res.json({ token: generateToken(user.id), user: safeUser(user) });
  } catch (err) {
    next(err);
  }
};

// GET /api/auth/me
const getMe = async (req, res) => {
  res.json({ user: safeUser(req.user) });
};

// PUT /api/auth/me
const updateMe = async (req, res, next) => {
  try {
    const { name, email } = req.body;
    const user = await User.findByPk(req.user.id);

    if (name)  user.name = name.trim();
    if (email) {
      const taken = await User.findOne({ where: { email: email.toLowerCase() } });
      if (taken && taken.id !== user.id)
        return res.status(400).json({ message: 'Email already in use.' });
      user.email = email.toLowerCase();
    }

    await user.save();
    res.json({ user: safeUser(user) });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login, getMe, updateMe };