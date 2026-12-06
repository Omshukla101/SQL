
const { DataTypes } = require('sequelize');
const sequelize = require('../utils/connectDB');

const Payment = sequelize.define('Payment', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    amount: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    paymentMethod: {
        type: DataTypes.ENUM('UPI', 'Card', 'NetBanking', 'Cash'),
        allowNull: false
    },
    transactionId: {
        type: DataTypes.STRING(255),
        unique: true
    },
    status: {
        type: DataTypes.ENUM('pending', 'success', 'failed'),
        defaultValue: 'pending'
    },
    paymentDate: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
});

module.exports = Payment;
