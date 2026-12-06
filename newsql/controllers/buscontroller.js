
const { Op } = require('sequelize');
const Bus = require('../models/Bus');

// POST /buses
const createBus = async (req, res) => {
    try {
        const {
            busNumber,
            busName,
            source,
            destination,
            totalSeats,
            availableSeats,
            price
        } = req.body;

        const newBus = await Bus.create({
            busNumber,
            busName,
            source,
            destination,
            totalSeats,
            availableSeats,
            price
        });

        res.status(201).json({
            message: 'Bus added successfully',
            data: newBus
        });

    } catch (err) {
        res.status(500).json({
            message: 'Error adding bus',
            error: err.message
        });
    }
};

// GET /buses/available/:seats
const getAvailableBuses = async (req, res) => {
    try {
        const seats = Number(req.params.seats);

        if (!Number.isInteger(seats) || seats < 0) {
            return res.status(400).json({
                message: 'Please provide a valid seat number'
            });
        }

        const buses = await Bus.findAll({
            where: {
                availableSeats: {
                    [Op.gt]: seats
                }
            }
        });

        res.status(200).json({
            message: 'Available buses fetched successfully',
            data: buses
        });

    } catch (err) {
        res.status(500).json({
            message: 'Error fetching buses',
            error: err.message
        });
    }
};

module.exports = {
    createBus,
    getAvailableBuses
};
