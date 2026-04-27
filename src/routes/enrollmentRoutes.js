const express = require('express');
const router = express.Router();

const {
  enrollStudent,
  getAllEnrollments,
  updateGrades,
  getGrades,
  getFinalGrade,
  deleteEnrollment
} = require('../controllers/enrollmentController');

router.post('/', enrollStudent);
router.get('/', getAllEnrollments);
router.put('/:id/grades', updateGrades);
router.get('/:id/grades', getGrades);
router.get('/:id/final-grade', getFinalGrade);
router.delete('/:id', deleteEnrollment);

module.exports = router;