
const controller = require('../controllers/studentController');

const express = require('express');
const router = express.Router();


router.post('/add', controller.createStudent);
router.put('/update/:id', controller.updateStudent);


module.exports = router;    