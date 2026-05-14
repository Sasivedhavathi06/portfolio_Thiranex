const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const authMiddleware = require('../middleware/authMiddleware');

// Public route
router.post('/', contactController.createMessage);

// Admin routes (protected)
router.get('/', authMiddleware, contactController.getAllMessages);
router.put('/:id', authMiddleware, contactController.updateMessageStatus);
router.delete('/:id', authMiddleware, contactController.deleteMessage);

module.exports = router;
