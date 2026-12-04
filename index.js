const express = require('express');
const mysql = require('mysql2');
const app = express();

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '8977',
    database: 'test_db'
});

connection.connect((err) => {
    if (err) {
        console.log('error connecting to database');
        return;
    }
    console.log('connected to database');


    const createTableQuery = `CREATE TABLE users (
            id int  AUTO_INCREMENT PRIMARY KEY,
            name varchar(255) NOT NULL,
            email varchar(255) NOT NULL,
            password varchar(255) NOT NULL
        )`
        connection.execute(createTableQuery, (err) => {
            if (err) {
                console.log('error creating table');
                return;
            }
            console.log('table created');
        });
});
app.get('/', (req, res) => {
    res.send('hello world');
});

app.listen(3000, () => {
    console.log('app listen at 3000');
})