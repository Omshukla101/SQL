const { User, Bus, Booking } = require('../models');
const parseInteger = require('../utils/parseInteger');

// POST /users
const createUser = async (req, res) => {
    try {
        const { name, email } = req.body || {};

        if (typeof name !== 'string' || !name.trim() || typeof email !== 'string' || !email.trim()) {
            return res.status(400).json({ message: 'Name and email are required' });
        }

        const user = await User.create({
            name: name.trim(),
            email: email.trim()
        });

        return res.status(201).json({
            message: 'User created successfully',
            user
        });
    } catch (err) {
        if (err.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({ message: 'Email already exists' });
        }
        return res.status(500).json({
            message: 'Error creating user',
            error: err.message
        });
    }
};

// GET /users
const getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll();
        return res.status(200).json(users);
    } catch (err) {
        return res.status(500).json({
            message: 'Error fetching users',
            error: err.message
        });
    }
};

// GET /users/:id/bookings
const getUserBookings = async (req, res) => {
    try {
        const userId = parseInteger(req.params.id);
        if (userId === null || userId <= 0) {
            return res.status(400).json({ message: 'Please provide a valid user id' });
        }

        const user = await User.findByPk(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const bookings = await Booking.findAll({
            where: { userId },
            attributes: ['id', 'seatNumber'],
            include: [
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
            message: 'Error fetching user bookings',
            error: err.message
        });
    }
};

module.exports = {
    createUser,
    getAllUsers,
    getUserBookings
};
