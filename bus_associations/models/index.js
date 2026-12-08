const User = require('./User');
const Bus = require('./Bus');
const Booking = require('./Booking');

// Link Users & Bookings (One-to-Many: one user can make multiple bookings)
User.hasMany(Booking, {
    foreignKey: 'userId',
    as: 'bookings',
    onDelete: 'CASCADE'
});
Booking.belongsTo(User, {
    foreignKey: 'userId',
    as: 'user'
});

// Link Buses & Bookings (One-to-Many: one bus can have multiple bookings)
Bus.hasMany(Booking, {
    foreignKey: 'busId',
    as: 'bookings',
    onDelete: 'CASCADE'
});
Booking.belongsTo(Bus, {
    foreignKey: 'busId',
    as: 'bus'
});

module.exports = {
    User,
    Bus,
    Booking
};
