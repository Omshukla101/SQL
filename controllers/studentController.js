
const db = require('../utils/connect_db');

const createStudent = (req, res) => {

    const { name, email } = req.body || {};

    if (typeof name !== 'string' || !name.trim() || typeof email !== 'string' || !email.trim()) {
        return res.status(400).send('Name and email are required');
    }

    const createQuery = 'INSERT INTO Users (name, email) VALUES (?, ?)';

    db.execute(createQuery, [name, email], (err, result) => {

        if (err) {
            console.log(err.message);
            res.status(500).send(err.message);
            return;
        }

        console.log('Student value inserted successfully');

        res.status(200).send(`Created with name ${name} and email ${email}`);
    });
};

const updateStudent = (req, res) => {
    const { id } = req.params;
    const { name, email } = req.body;

    const updateQuery = 'UPDATE Users SET name = ?, email = ? WHERE id = ?';
    db.execute(updateQuery, [name, email, id], (err, result) => {
        if (err) {
            console.log(err.message);
            res.status(500).send(err.message);
            return;
        }
        if(result.affectedRows === 0) {
            res.status(404).send(`Student with id ${id} not found`);
            return;
        }
        console.log('Student value updated successfully');
        res.status(200).send(`Updated student with id ${id}`);
    });
}

const deleteStudent = (req, res) => {
    const { id } = req.params;

    const deleteQuery = 'DELETE FROM Users WHERE id = ?';
    db.execute(deleteQuery, [id], (err, result) => {
        if (err) {
            console.log(err.message);
            res.status(500).send(err.message);
            return;
        }
        if(result.affectedRows === 0) {
            res.status(404).send(`Student with id ${id} not found`);
            return;
        }
        console.log('Student value deleted successfully');
        res.status(200).send(`Deleted student with id ${id}`);
    });
}

module.exports = {
    createStudent,
    updateStudent,
    deleteStudent
};
