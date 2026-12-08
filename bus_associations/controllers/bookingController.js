const { sequelize } = require('../utils/connectDB');
const { User, Bus, Booking } = require('../models');
const parseInteger = require('../utils/parseInteger');

// POST /bookings
const createBooking = async (req, res) => {
    const transaction = await sequelize.transaction();
    try {
        const { userId, busId, seatNumber } = req.body || {};

        const parsedUserId = parseInteger(userId);
        const parsedBusId = parseInteger(busId);
        const parsedSeatNumber = parseInteger(seatNumber);

        if (parsedUserId === null || parsedUserId <= 0) {
            await transaction.rollback();
            return res.status(400).json({ message: 'userId must be a positive integer' });
        }
        if (parsedBusId === null || parsedBusId <= 0) {
            await transaction.rollback();
            return res.status(400).json({ message: 'busId must be a positive integer' });
        }
        if (parsedSeatNumber === null || parsedSeatNumber <= 0) {
            await transaction.rollback();
            return res.status(400).json({ message: 'seatNumber must be a positive integer' });
        }

        const user = await User.findByPk(parsedUserId, { transaction });
        if (!user) {
            await transaction.rollback();
            return res.status(404).json({ message: 'User not found' });
        }

        const bus = await Bus.findByPk(parsedBusId, {
            transaction,
            lock: transaction.LOCK.UPDATE
        });
        if (!bus) {
            await transaction.rollback();
            return res.status(404).json({ message: 'Bus not found' });
        }

        if (parsedSeatNumber > bus.totalSeats) {
            await transaction.rollback();
            return res.status(400).json({ message: 'seatNumber cannot exceed bus totalSeats' });
        }

        if (bus.availableSeats <= 0) {
            await transaction.rollback();
            return res.status(400).json({ message: 'No available seats on this bus' });
        }

        const booking = await Booking.create(
            {
                userId: parsedUserId,
                busId: parsedBusId,
                seatNumber: parsedSeatNumber
            },
            { transaction }
        );

        await bus.decrement('availableSeats', { by: 1, transaction });
        await transaction.commit();

        return res.status(201).json({
            message: 'Booking created successfully',
            booking
        });
    } catch (err) {
        await transaction.rollback();
        return res.status(500).json({
            message: 'Error creating booking',
            error: err.message
        });
    }
};

// GET /bookings
const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.findAll({
            attributes: ['id', 'seatNumber', 'userId', 'busId'],
            include: [
                {
                    model: User,
                    as: 'user',
                    attributes: ['name', 'email']
                },
                {
                    model: Bus,
                    as: 'bus',
                    attributes: ['busNumber']
                }
            ],
            order: [['id', 'ASC']]
        });

        return res.status(200).json(bookings);
    } catch (err) {
        return res.status(500).json({
            message: 'Error fetching bookings',
            error: err.message
        });
    }
};

module.exports = {
    createBooking,
    getAllBookings
};
