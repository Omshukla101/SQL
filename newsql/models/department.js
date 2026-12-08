const {sequelize, DataTypes} = require('../config/db');

const sequelize = require('../utils/connectDB');    
const department = sequelize.define('Department', {
    id: {
        primaryKey: true,
        type: DataTypes.INTEGER,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    }
});
module.exports = department;