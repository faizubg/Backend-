const express = require('express');

const register = require('../controllers/auth');
const router = express.Router();

const { protect } = require('../middleware/auth');

router.post('/register', register.register);
router.post('/login', register.login
);

router.get('/me', protect, register.getMe);
module.exports = router;