
const User = require('../models/User');

// POST /users
const createUser = async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;

        const newUser = await User.create({
            name,
            email,
            password,
            phone
        });

        res.status(201).json({
            message: 'User created successfully',
            data: newUser
        });

    } catch (err) {
        res.status(500).json({
            message: 'Error creating user',
            error: err.message
        });
    }
};

// GET /users
const getUsers = async (req, res) => {
    try {
        const users = await User.findAll();

        res.status(200).json({
            message: 'Users fetched successfully',
            data: users
        });

    } catch (err) {
        res.status(500).json({
            message: 'Error fetching users',
            error: err.message
        });
    }
};

module.exports = {
    createUser,
    getUsers
};
