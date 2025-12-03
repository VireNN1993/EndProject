const express = require('express');
const router = express.Router();
const { register, login, getMe, getAllUsers, updateProfile, updatePassword } = require('../controllers/authController');
const { isUser, isAdmin } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validate');
const rateLimit = require('express-rate-limit');

// Rate limiting only for login (to prevent brute force attacks)
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // Allow 10 login attempts per 15 minutes
  message: 'Too many login attempts, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
});

// Rate limiting for registration - DISABLED completely
// Registration doesn't need rate limiting as it's not a security risk
// Users should be able to try multiple times to fix validation errors
router.post('/register', validate(schemas.register), register);
router.post('/login', loginLimiter, validate(schemas.login), login);
router.get('/me', isUser, getMe);
router.put('/profile', isUser, validate(schemas.updateProfile), updateProfile);
router.put('/password', isUser, validate(schemas.updatePassword), updatePassword);
router.get('/users', isAdmin, getAllUsers);

module.exports = router;

