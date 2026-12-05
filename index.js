
const express = require('express');
const db = require('./utils/connect_db');
const studentRoutes = require('./routes/studentRoute');
const userRoutes = require('./routes/userRoute');
const busRoutes = require('./routes/busRoute');
const app = express();

app.use(express.json());
app.get('/', (req, res) => {
    res.send('Hello World');
});

app.use('/students', studentRoutes);
app.use('/users', userRoutes);
app.use('/buses', busRoutes);

app.listen(3000, () => {
    console.log('App listening at 3000');
});
