const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/select-trainer', userController.selectTrainer);
router.get('/:id', userController.getUser);
router.post('/workout', userController.logWorkout);
router.post('/nutrition', userController.logNutrition);

module.exports = router;
