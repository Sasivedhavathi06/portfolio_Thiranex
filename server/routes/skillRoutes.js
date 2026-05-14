const express = require('express');
const router = express.Router();
const skillController = require('../controllers/skillController');
const authMiddleware = require('../middleware/authMiddleware');

// Public routes
router.get('/', skillController.getAllSkills);
router.get('/category/:category', skillController.getSkillsByCategory);

// Admin routes (protected)
router.post('/', authMiddleware, skillController.createSkill);
router.delete('/:id', authMiddleware, skillController.deleteSkill);

module.exports = router;
