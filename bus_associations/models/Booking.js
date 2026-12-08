const { DataTypes } = require('sequelize');
const { sequelize } = require('../utils/connectDB');

const Booking = sequelize.define('Booking', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    seatNumber: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    // Foreign key linking each booking to the user who created it
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'Users',
            key: 'id'
        }
    },
    // Foreign key linking each booking to the bus being booked
    busId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'Buses',
            key: 'id'
        }
    }
});

module.exports = Booking;
