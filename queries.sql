-- 1. Insert Sample Data

-- Users
INSERT INTO Users (name, email) VALUES
    ('Alice Johnson', 'alice@example.com'),
    ('Bob Smith', 'bob@example.com'),
    ('Charlie Brown', 'charlie@example.com');

-- Buses
INSERT INTO Buses (busNumber, totalSeats, availableSeats) VALUES
    ('BUS-101', 40, 25),
    ('BUS-102', 40, 8),
    ('BUS-103', 50, 15),
    ('BUS-104', 30, 10),
    ('BUS-105', 35, 0);

-- Bookings
INSERT INTO Bookings (seatNumber) VALUES
    (5),
    (12),
    (18);

-- Payments
INSERT INTO Payments (amountPaid, paymentStatus) VALUES
    (450.00, 'Completed'),
    (320.50, 'Pending'),
    (600.00, 'Completed');


-- 2. Retrieve Data Queries

-- Fetching Users: Retrieve all users from the database
SELECT * FROM Users;

-- Retrieve all buses
SELECT * FROM Buses;

-- Filtering Buses by Seat Availability: Retrieve all buses where available seats are greater than 10
SELECT * FROM Buses WHERE availableSeats > 10;

-- Retrieve all bookings
SELECT * FROM Bookings;

-- Retrieve all payments
SELECT * FROM Payments;
