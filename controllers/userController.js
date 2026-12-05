const db = require('../utils/connect_db');

/**
 * Add a new user to the Users table.
 */
const addUser = (req, res) => {
    const { name, email } = req.body || {};

    if (typeof name !== 'string' || !name.trim() || typeof email !== 'string' || !email.trim()) {
        return res.status(400).json({ error: 'Name and email are required' });
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const insertQuery = 'INSERT INTO Users (name, email) VALUES (?, ?)';

    db.execute(insertQuery, [trimmedName, trimmedEmail], (err, result) => {
        if (err) {
            console.error(err.message);
            return res.status(500).json({ error: err.message });
        }

        return res.status(201).json({
            message: 'User created successfully',
            user: {
                id: result.insertId,
                name: trimmedName,
                email: trimmedEmail
            }
        });
    });
};

/**
 * Retrieve all users from the Users table.
 */
const getAllUsers = (req, res) => {
    const selectQuery = 'SELECT * FROM Users';

    db.execute(selectQuery, (err, results) => {
        if (err) {
            console.error(err.message);
            return res.status(500).json({ error: err.message });
        }

        return res.status(200).json(results);
    });
};

module.exports = {
    addUser,
    getAllUsers
};
