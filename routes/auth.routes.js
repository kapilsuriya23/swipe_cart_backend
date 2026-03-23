const express = require('express');
const router  = express.Router();
const { register, login, googleAuth, getMe, updateMe } = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth');

router.post('/register', register);
router.post('/login',    login);
router.post('/google',   protect, googleAuth);  // Flutter sends Firebase token
router.get('/me',        protect, getMe);
router.put('/me',        protect, updateMe);

module.exports = router;