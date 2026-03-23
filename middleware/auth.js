const jwt   = require('jsonwebtoken');
const User  = require('../models/User');
const admin = require('../config/firebase');

/// Verifies either a JWT (email/password users) or a Firebase ID token (Google users).
/// Attaches req.user = { id, name, email, isGoogleUser } on success.
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorised — no token.' });
  }

  try {
    // ── Try JWT first (email/password users) ─────────────────────────────
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user    = await User.findById(decoded.id).select('-password');
    if (!user) return res.status(401).json({ message: 'User not found.' });
    req.user = user;
    return next();
  } catch (_) {
    // ── JWT failed — try Firebase token (Google users) ────────────────────
    try {
      const decoded = await admin.auth().verifyIdToken(token);
      let user = await User.findOne({ firebaseUid: decoded.uid });

      if (!user) {
        // First Google sign-in — create user in MongoDB
        user = await User.create({
          name:         decoded.name || 'User',
          email:        decoded.email || '',
          firebaseUid:  decoded.uid,
          isGoogleUser: true,
          photoUrl:     decoded.picture || '',
        });
      }

      req.user = user;
      return next();
    } catch (err) {
      return res.status(401).json({ message: 'Not authorised — invalid token.' });
    }
  }
};

module.exports = { protect };