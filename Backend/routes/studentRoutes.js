const express = require('express');
const router = express.Router();
const validateObjectId = require('../middleware/validateObjectId');
const {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} = require('../controllers/studentController');

router.route('/').get(getStudents).post(createStudent);

router
  .route('/:id')
  .get(validateObjectId, getStudentById)
  .put(validateObjectId, updateStudent)
  .delete(validateObjectId, deleteStudent);

module.exports = router;
