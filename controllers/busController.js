const db = require('../utils/connect_db');

const parseInteger = (value) => {
    if (typeof value === 'number') {
        return Number.isInteger(value) ? value : null;
    }
    if (typeof value === 'string' && value.trim() !== '') {
        const parsed = Number(value.trim());
        return Number.isInteger(parsed) ? parsed : null;
    }
    return null;
};

/**
 * Add a new bus to the Buses table.
 */
const addBus = (req, res) => {
    const { busNumber, totalSeats, availableSeats } = req.body || {};

    if (typeof busNumber !== 'string' || !busNumber.trim()) {
        return res.status(400).json({ error: 'busNumber is required' });
    }

    const parsedTotalSeats = parseInteger(totalSeats);
    if (parsedTotalSeats === null || parsedTotalSeats <= 0) {
        return res.status(400).json({ error: 'totalSeats must be a positive integer' });
    }

    const parsedAvailableSeats = parseInteger(availableSeats);
    if (parsedAvailableSeats === null || parsedAvailableSeats < 0) {
        return res.status(400).json({ error: 'availableSeats must be a non-negative integer' });
    }

    if (parsedAvailableSeats > parsedTotalSeats) {
        return res.status(400).json({ error: 'availableSeats cannot exceed totalSeats' });
    }

    const trimmedBusNumber = busNumber.trim();
    const insertQuery = 'INSERT INTO Buses (busNumber, totalSeats, availableSeats) VALUES (?, ?, ?)';

    db.execute(
        insertQuery,
        [trimmedBusNumber, parsedTotalSeats, parsedAvailableSeats],
        (err, result) => {
            if (err) {
                console.error(err.message);
                return res.status(500).json({ error: err.message });
            }

            return res.status(201).json({
                message: 'Bus created successfully',
                bus: {
                    id: result.insertId,
                    busNumber: trimmedBusNumber,
                    totalSeats: parsedTotalSeats,
                    availableSeats: parsedAvailableSeats
                }
            });
        }
    );
};

/**
 * Retrieve all buses with more than the specified number of available seats.
 */
const getAvailableBuses = (req, res) => {
    const minSeats = parseInteger(req.params.seats);

    if (minSeats === null || minSeats < 0) {
        return res.status(400).json({ error: 'seats parameter must be a non-negative integer' });
    }

    const selectQuery = 'SELECT * FROM Buses WHERE availableSeats > ?';

    db.execute(selectQuery, [minSeats], (err, results) => {
        if (err) {
            console.error(err.message);
            return res.status(500).json({ error: err.message });
        }

        return res.status(200).json(results);
    });
};

module.exports = {
    addBus,
    getAvailableBuses
};
