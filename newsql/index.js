const express = require('express');
const app = express();

const studroute = require('./routers/studroute');
const connection = require('./utils/connectDB');
const StudentRout = require('./routers/studroute');
// IMPORTANT: Add this middleware
app.use(express.json());

app.use('/students', studroute);
connection.sync({ force: true }).then(() => {
    app.listen(3000, () => {
        console.log('Server is running on port 3000');
    })
}).catch((err) => {
    console.error('Unable to connect to the database:', err);
});


