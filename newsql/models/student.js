const {sequelize, DataTypes} = require('../config/db');

const sequelize = require('../utils/connectDB');

const student = sequelize.define('Student', {
    id: {
        primaryKey: true,
        type: DataTypes.INTEGER,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
});
module.exports = student;