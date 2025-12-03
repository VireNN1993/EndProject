const express = require('express');
const router = express.Router();
const { getDashboardStats } = require('../controllers/analyticsController');
const { isUser, isAdmin } = require('../middleware/auth');

router.get('/dashboard', isUser, isAdmin, getDashboardStats);

module.exports = router;

