const TABLE_SCHEMAS = [
    {
        name: 'Users',
        sql: `
            CREATE TABLE IF NOT EXISTS Users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) NOT NULL
            )
        `
    },
    {
        name: 'Buses',
        sql: `
            CREATE TABLE IF NOT EXISTS Buses (
                id INT AUTO_INCREMENT PRIMARY KEY,
                busNumber VARCHAR(255) NOT NULL,
                totalSeats INT NOT NULL,
                availableSeats INT NOT NULL
            )
        `
    },
    {
        name: 'Bookings',
        sql: `
            CREATE TABLE IF NOT EXISTS Bookings (
                id INT AUTO_INCREMENT PRIMARY KEY,
                seatNumber INT NOT NULL
            )
        `
    },
    {
        name: 'Payments',
        sql: `
            CREATE TABLE IF NOT EXISTS Payments (
                id INT AUTO_INCREMENT PRIMARY KEY,
                amountPaid DECIMAL(10,2) NOT NULL,
                paymentStatus VARCHAR(255) NOT NULL
            )
        `
    }
];

module.exports = { TABLE_SCHEMAS };
