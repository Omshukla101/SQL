const { Sequelize } = require('sequelize');
const mysql = require('mysql2/promise');

const DB_NAME = 'bus_associations';
const DB_USER = 'root';
const DB_PASSWORD = '8977';
const DB_HOST = 'localhost';

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
    host: DB_HOST,
    dialect: 'mysql',
    logging: false
});

/**
 * Ensure the target database exists and verify Sequelize connectivity.
 */
const connectDB = async () => {
    const connection = await mysql.createConnection({
        host: DB_HOST,
        user: DB_USER,
        password: DB_PASSWORD
    });

    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``);
    await connection.end();

    await sequelize.authenticate();
    console.log('Database connected successfully');
};

module.exports = {
    sequelize,
    connectDB
};
