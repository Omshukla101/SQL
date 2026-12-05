const mysql = require('mysql2');
const dbConfig = require('./db_config');
const { TABLE_SCHEMAS } = require('./schema');

const connection = mysql.createConnection(dbConfig);

const createTablesSequentially = (index = 0) => {
    if (index >= TABLE_SCHEMAS.length) return;

    const { name, sql } = TABLE_SCHEMAS[index];
    connection.query(sql, (err) => {
        if (err) {
            console.log(err);
            return;
        }
        console.log(`${name} table created`);
        createTablesSequentially(index + 1);
    });
};

connection.connect((err) => {
    if (err) {
        console.log('Error connecting to database', err);
        return;
    }

    console.log('Connected to database');
    createTablesSequentially();
});

module.exports = connection;
