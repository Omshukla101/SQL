const express = require('express');

const courseController = require('../controllers/courseController');
const router = express.Router();

router.post('/courses', courseController.addCourse);
router.post('/addStudentToCourse', courseController.addStudentToCourse);

module.exports = router;