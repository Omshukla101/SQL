const {Sequelize, DataTypes}= require('sequelize');
const sequelize=require('../utils/connectDB');

const Student = sequelize.define('Student', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    email: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true
    },
    age: {
        type: DataTypes.INTEGER
    }
});

exports = module.exports = Student;