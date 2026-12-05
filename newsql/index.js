const express = require('express');
const app = express();

const studroute = require('./routers/studroute');
const connection = require('./utils/connectDB');

// IMPORTANT: Add this middleware
app.use(express.json());

app.use('/students', studroute);

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});