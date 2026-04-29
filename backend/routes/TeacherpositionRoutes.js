const express = require('express');
const router = express.Router();
const {
  getTeacherPositions,
  createTeacherPosition,
} = require('../controllers/TeacherpositionController');

// GET /teacher-positions - list all positions
router.get('/', getTeacherPositions);

// POST /teacher-positions - create a new position
router.post('/', createTeacherPosition);

module.exports = router;