const express = require('express');
const { getAllMemberships, createMembership } = require('../controllers/membershipController');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();
router.get('/', requireAuth, getAllMemberships);
router.post('/', requireAuth, createMembership);

module.exports = router;
