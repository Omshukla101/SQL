const mysql = require('mysql2/promise');
const dbConfig = require('./utils/db_config');
const { TABLE_SCHEMAS } = require('./utils/schema');

const SAMPLE_USERS = [
    { name: 'Alice Johnson', email: 'alice@example.com' },
    { name: 'Bob Smith', email: 'bob@example.com' },
    { name: 'Charlie Brown', email: 'charlie@example.com' }
];

const SAMPLE_BUSES = [
    { busNumber: 'BUS-101', totalSeats: 40, availableSeats: 25 },
    { busNumber: 'BUS-102', totalSeats: 40, availableSeats: 8 },
    { busNumber: 'BUS-103', totalSeats: 50, availableSeats: 15 },
    { busNumber: 'BUS-104', totalSeats: 30, availableSeats: 10 },
    { busNumber: 'BUS-105', totalSeats: 35, availableSeats: 0 }
];

const SAMPLE_BOOKINGS = [
    { seatNumber: 5 },
    { seatNumber: 12 },
    { seatNumber: 18 }
];

const SAMPLE_PAYMENTS = [
    { amountPaid: 450.00, paymentStatus: 'Completed' },
    { amountPaid: 320.50, paymentStatus: 'Pending' },
    { amountPaid: 600.00, paymentStatus: 'Completed' }
];

const seedTableIfEmpty = async (connection, tableName, insertSql, rows, rowValuesFn) => {
    const [existing] = await connection.execute(`SELECT COUNT(*) AS count FROM ${tableName}`);
    if (existing[0].count > 0) {
        return;
    }

    for (const row of rows) {
        await connection.execute(insertSql, rowValuesFn(row));
    }
};

const seedDatabase = async () => {
    const connection = await mysql.createConnection(dbConfig);

    try {
        for (const { sql } of TABLE_SCHEMAS) {
            await connection.query(sql);
        }

        // Insert sample users (idempotent by email)
        for (const user of SAMPLE_USERS) {
            const [rows] = await connection.execute(
                'SELECT COUNT(*) AS count FROM Users WHERE email = ?',
                [user.email]
            );
            if (rows[0].count === 0) {
                await connection.execute(
                    'INSERT INTO Users (name, email) VALUES (?, ?)',
                    [user.name, user.email]
                );
            }
        }

        // Insert sample buses (idempotent by busNumber)
        for (const bus of SAMPLE_BUSES) {
            const [rows] = await connection.execute(
                'SELECT COUNT(*) AS count FROM Buses WHERE busNumber = ?',
                [bus.busNumber]
            );
            if (rows[0].count === 0) {
                await connection.execute(
                    'INSERT INTO Buses (busNumber, totalSeats, availableSeats) VALUES (?, ?, ?)',
                    [bus.busNumber, bus.totalSeats, bus.availableSeats]
                );
            }
        }

        // Insert sample bookings and payments if empty
        await seedTableIfEmpty(
            connection,
            'Bookings',
            'INSERT INTO Bookings (seatNumber) VALUES (?)',
            SAMPLE_BOOKINGS,
            (b) => [b.seatNumber]
        );

        await seedTableIfEmpty(
            connection,
            'Payments',
            'INSERT INTO Payments (amountPaid, paymentStatus) VALUES (?, ?)',
            SAMPLE_PAYMENTS,
            (p) => [p.amountPaid, p.paymentStatus]
        );

        // Retrieve and display stored data using raw SQL queries
        const [users] = await connection.execute('SELECT * FROM Users');
        const [buses] = await connection.execute('SELECT * FROM Buses');
        const [availableBuses] = await connection.execute(
            'SELECT * FROM Buses WHERE availableSeats > ?',
            [10]
        );
        const [bookings] = await connection.execute('SELECT * FROM Bookings');
        const [payments] = await connection.execute('SELECT * FROM Payments');

        console.log('All Users:', users);
        console.log('All Buses:', buses);
        console.log('Buses with > 10 available seats:', availableBuses);
        console.log('All Bookings:', bookings);
        console.log('All Payments:', payments);
    } finally {
        await connection.end();
    }
};

seedDatabase().catch((err) => {
    console.error('Error seeding database:', err);
    process.exit(1);
});
