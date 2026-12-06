
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('bus_booking', 'root', '8977', {
    host: 'localhost',
    dialect: 'mysql'
});

(async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected successfully');
    } catch (err) {
        console.log('Unable to connect:', err.message);
    }
})();

module.exports = sequelize;
