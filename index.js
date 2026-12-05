
const express = require('express');
const mysql = require('mysql2');
const app = express();

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '8977',
    database: 'test_db'
});

connection.connect((err) => {
    if (err) {
        console.log('Error connecting to database', err);
        return;
    }

    console.log('Connected to database');

    // 1. Users Table
    const createUsersTable = `
        CREATE TABLE IF NOT EXISTS Users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) NOT NULL
        )
    `;

    // 2. Buses Table
    const createBusesTable = `
        CREATE TABLE IF NOT EXISTS Buses (
            id INT AUTO_INCREMENT PRIMARY KEY,
            busNumber VARCHAR(255) NOT NULL,
            totalSeats INT NOT NULL,
            availableSeats INT NOT NULL
        )
    `;

    // 3. Bookings Table
    const createBookingsTable = `
        CREATE TABLE IF NOT EXISTS Bookings (
            id INT AUTO_INCREMENT PRIMARY KEY,
            seatNumber INT NOT NULL
        )
    `;

    // 4. Payments Table
    const createPaymentsTable = `
        CREATE TABLE IF NOT EXISTS Payments (
            id INT AUTO_INCREMENT PRIMARY KEY,
            amountPaid DECIMAL(10,2) NOT NULL,
            paymentStatus VARCHAR(255) NOT NULL
        )
    `;

    // Execute queries one by one
    connection.query(createUsersTable, (err) => {
        if (err) return console.log(err);
        console.log('Users table created');

        connection.query(createBusesTable, (err) => {
            if (err) return console.log(err);
            console.log('Buses table created');

            connection.query(createBookingsTable, (err) => {
                if (err) return console.log(err);
                console.log('Bookings table created');

                connection.query(createPaymentsTable, (err) => {
                    if (err) return console.log(err);
                    console.log('Payments table created');
                });
            });
        });
    });
});

app.get('/', (req, res) => {
    res.send('Hello World');
});

app.listen(3000, () => {
    console.log('App listening at 3000');
});
