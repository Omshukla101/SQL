const express = require('express');
const busController = require('../controllers/busController');

const router = express.Router();

router.post('/', busController.createBus);
router.get('/', busController.getAllBuses);
router.get('/:id/bookings', busController.getBusBookings);

module.exports = router;
