const express = require('express');
const router = express.Router();
const { getDashboard, subscribeToPlan } = require('../controllers/user.controller');
const verifyToken = require('../middleware/auth');
const validate = require('../middleware/validate');
const { subscribePlanSchema } = require('../validators/user.validator');

// GET /api/user/dashboard
router.get('/dashboard', verifyToken, getDashboard);

// POST /api/user/subscribe
router.post('/subscribe', verifyToken, validate(subscribePlanSchema), subscribeToPlan);

module.exports = router;
