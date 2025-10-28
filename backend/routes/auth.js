
const express = require('express');
const router = express.Router();
const { signin, login } = require('../controllers/authController');

router.post('/signin', signin);
router.post('/login', login);

module.exports = router;
