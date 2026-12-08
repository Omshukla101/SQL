const express = require('express');
const { sequelize, connectDB } = require('./utils/connectDB');
require('./models');

const userRoutes = require('./routes/userRoutes');
const busRoutes = require('./routes/busRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Bus Booking Associations API is running');
});

app.use('/users', userRoutes);
app.use('/buses', busRoutes);
app.use('/bookings', bookingRoutes);

const startServer = async () => {
    try {
        await connectDB();
        await sequelize.sync();
        console.log('All tables synced successfully');

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (err) {
        console.error('Server startup error:', err.message);
        process.exit(1);
    }
};

startServer();
