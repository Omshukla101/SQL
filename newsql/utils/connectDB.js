
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('students', 'root', '8977', {
    host: 'localhost',
    dialect: 'mysql'
});

module.exports = sequelize;
