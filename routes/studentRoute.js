
const controller = require('../controllers/studentController');

const express = require('express');
const router = express.Router();


router.post('/add', controller.createStudent);
router.put('/update/:id', controller.updateStudent);
router.delete('/delete/:id',controller.deleteStudent);

module.exports = router;    