const { sequelize, connectDB } = require('./utils/connectDB');
const { User, Bus, Booking } = require('./models');

const seedDatabase = async () => {
    await connectDB();
    await sequelize.sync();

    try {
        const [alice] = await User.findOrCreate({
            where: { email: 'alice@example.com' },
            defaults: { name: 'Alice Johnson', email: 'alice@example.com' }
        });

        const [bob] = await User.findOrCreate({
            where: { email: 'bob@example.com' },
            defaults: { name: 'Bob Smith', email: 'bob@example.com' }
        });

        const [bus1] = await Bus.findOrCreate({
            where: { busNumber: 'BUS-101' },
            defaults: { busNumber: 'BUS-101', totalSeats: 40, availableSeats: 40 }
        });

        const [bus2] = await Bus.findOrCreate({
            where: { busNumber: 'BUS-102' },
            defaults: { busNumber: 'BUS-102', totalSeats: 30, availableSeats: 30 }
        });

        const existingBookings = await Booking.count();
        if (existingBookings === 0) {
            const sampleBookings = [
                { userId: alice.id, busId: bus1.id, seatNumber: 5 },
                { userId: alice.id, busId: bus2.id, seatNumber: 12 },
                { userId: bob.id, busId: bus1.id, seatNumber: 18 }
            ];

            await Booking.bulkCreate(sampleBookings);
            await bus1.decrement('availableSeats', { by: 2 });
            await bus2.decrement('availableSeats', { by: 1 });
            console.log('Sample bookings inserted successfully');
        }

        const aliceBookings = await Booking.findAll({
            where: { userId: alice.id },
            attributes: ['id', 'seatNumber'],
            include: [{ model: Bus, as: 'bus', attributes: ['busNumber'] }],
            order: [['id', 'ASC']]
        });

        const bus1Bookings = await Booking.findAll({
            where: { busId: bus1.id },
            attributes: ['id', 'seatNumber'],
            include: [{ model: User, as: 'user', attributes: ['name', 'email'] }],
            order: [['id', 'ASC']]
        });

        console.log('Bookings for Alice:', JSON.stringify(aliceBookings, null, 2));
        console.log('Bookings for BUS-101:', JSON.stringify(bus1Bookings, null, 2));
    } finally {
        await sequelize.close();
    }
};

seedDatabase().catch((err) => {
    console.error('Error seeding database:', err.message);
    process.exit(1);
});
