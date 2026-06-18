const express = require('express');
const router = express.Router();
const { register, login, profile } = require('../controllers/authController');
const { auth } = require('../middleware/auth');
const { validate } = require('../middleware/validateRequest');
const { registerSchema, loginSchema } = require('../validation/schemas');

router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);
router.get('/profile', auth, profile);

module.exports = router;
