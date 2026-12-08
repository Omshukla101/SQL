
const express = require('express');
const app = express();
const courseRoutes = require('./routers/courceRoutes');
const sequelize = require('./utils/connectDB');

const User = require('./models/User');

require('..newsql/models');
// Import all models
const User = require('./models/User');
const Bus = require('./models/Bus');
const Booking = require('./models/Booking');
const Payment = require('./models/Payment');

// Import routes
const userRoutes = require('./routers/userroutes');
const busRoutes = require('./routers/busroutes');

// Middleware
app.use(express.json());

// Routes
app.use('/users', userRoutes);
app.use('/buses', busRoutes);
app.use('/courses', courseRoutes);

// Insert sample data
const insertSampleData = async () => {

    // Insert 3 users
    const userCount = await User.count();

    if (userCount === 0) {
        await User.create({
            name: 'Om Shukla',
            email: 'om@gmail.com',
            password: '123456',
            phone: '9876543210'
        });

        await User.create({
            name: 'Rahul Sharma',
            email: 'rahul@gmail.com',
            password: '123456',
            phone: '9876543211'
        });

        await User.create({
            name: 'Amit Patil',
            email: 'amit@gmail.com',
            password: '123456',
            phone: '9876543212'
        });

        console.log('3 users inserted successfully');
    }

    // Insert 2 buses
    const busCount = await Bus.count();

    if (busCount === 0) {
        await Bus.create({
            busNumber: 'MH01AB1234',
            busName: 'Volvo AC Sleeper',
            source: 'Mumbai',
            destination: 'Pune',
            totalSeats: 40,
            availableSeats: 25,
            price: 500
        });

        await Bus.create({
            busNumber: 'MH02CD5678',
            busName: 'Express Travels',
            source: 'Mumbai',
            destination: 'Nashik',
            totalSeats: 50,
            availableSeats: 8,
            price: 350
        });

        console.log('2 buses inserted successfully');
    }
};

// Connect database and start server
const startServer = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected successfully');

        await sequelize.sync();
        console.log('All tables created successfully');

        await insertSampleData();

        app.listen(3000, () => {
            console.log('Server running on port 3000');
        });

    } catch (err) {
        console.log('Server error:', err.message);
    }
};

startServer();
