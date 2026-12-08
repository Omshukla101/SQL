const { User, Bus, Booking } = require('../models');
const parseInteger = require('../utils/parseInteger');

// POST /buses
const createBus = async (req, res) => {
    try {
        const { busNumber, totalSeats, availableSeats } = req.body || {};

        if (typeof busNumber !== 'string' || !busNumber.trim()) {
            return res.status(400).json({ message: 'busNumber is required' });
        }

        const parsedTotalSeats = parseInteger(totalSeats);
        if (parsedTotalSeats === null || parsedTotalSeats <= 0) {
            return res.status(400).json({ message: 'totalSeats must be a positive integer' });
        }

        const parsedAvailableSeats = parseInteger(availableSeats);
        if (parsedAvailableSeats === null || parsedAvailableSeats < 0) {
            return res.status(400).json({ message: 'availableSeats must be a non-negative integer' });
        }

        if (parsedAvailableSeats > parsedTotalSeats) {
            return res.status(400).json({ message: 'availableSeats cannot exceed totalSeats' });
        }

        const bus = await Bus.create({
            busNumber: busNumber.trim(),
            totalSeats: parsedTotalSeats,
            availableSeats: parsedAvailableSeats
        });

        return res.status(201).json({
            message: 'Bus created successfully',
            bus
        });
    } catch (err) {
        if (err.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({ message: 'Bus with this busNumber already exists' });
        }
        return res.status(500).json({
            message: 'Error creating bus',
            error: err.message
        });
    }
};

// GET /buses
const getAllBuses = async (req, res) => {
    try {
        const buses = await Bus.findAll();
        return res.status(200).json(buses);
    } catch (err) {
        return res.status(500).json({
            message: 'Error fetching buses',
            error: err.message
        });
    }
};

// GET /buses/:id/bookings
const getBusBookings = async (req, res) => {
    try {
        const busId = parseInteger(req.params.id);
        if (busId === null || busId <= 0) {
            return res.status(400).json({ message: 'Please provide a valid bus id' });
        }

        const bus = await Bus.findByPk(busId);
        if (!bus) {
            return res.status(404).json({ message: 'Bus not found' });
        }

        const bookings = await Booking.findAll({
            where: { busId },
            attributes: ['id', 'seatNumber'],
            include: [
                {
                    model: User,
                    as: 'user',
                    attributes: ['name', 'email']
                }
            ],
            order: [['id', 'ASC']]
        });

        return res.status(200).json(bookings);
    } catch (err) {
        return res.status(500).json({
            message: 'Error fetching bus bookings',
            error: err.message
        });
    }
};

module.exports = {
    createBus,
    getAllBuses,
    getBusBookings
};
