
const studcontroller = require('../controllers/studcontroller'); 
const express = require('express');
const router = express.Router();



router.post('/', studcontroller.createStudent);
router.get('/', studcontroller.getAllStudents);
router.get('/:id', studcontroller.getStudentById);
router.put('/:id', studcontroller.updateStudent);
router.delete('/:id', studcontroller.deleteStudent);



module.exports = router;