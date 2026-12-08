const {sequelize, DataTypes} = require('../config/db');

const sequelize = require('../utils/connectDB');


const course = sequelize.define('Course', {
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
module.exports = course;    