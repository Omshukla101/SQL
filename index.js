
const express = require('express');
const db = require('./utils/connect_db');
const studentRoutes = require('./routes/studentRoute');
const app = express();

app.use(express.json());    
app.get('/', (req, res) => {
    res.send('Hello World');
});

app.use('/students', studentRoutes);
app.listen(3000, () => {
    console.log('App listening at 3000');
});
