
const Student = require('../models/students');

// CREATE STUDENT
const createStudent = async (req, res) => {
    try {
        const { name, email, age } = req.body;

        const student = await Student.create({
            name,
            email,
            age
        });

        res.status(201).json({
            message: 'Student added successfully',
            student
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};


// GET ALL STUDENTS
const getAllStudents = async (req, res) => {
    try {
        const students = await Student.findAll();

        res.status(200).json(students);

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};


// GET STUDENT BY ID
const getStudentById = async (req, res) => {
    try {
        const { id } = req.params;

        const student = await Student.findByPk(id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json(student);

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};


// UPDATE STUDENT
const updateStudent = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, age } = req.body;

        const student = await Student.findByPk(id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        await student.update({
            name,
            email,
            age
        });

        res.status(200).json({
            message: 'Student updated successfully',
            student
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};


// DELETE STUDENT
const deleteStudent = async (req, res) => {
    try {
        const { id } = req.params;

        const student = await Student.findByPk(id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        await student.destroy();

        res.status(200).json({
            message: 'Student deleted successfully'
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};


module.exports = {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
};











// // 1. POST /students - Insert Student
// const createStudent = (req, res) => {
//     const { name, email, age } = req.body;

//     const sql = 'INSERT INTO Students (name, email, age) VALUES (?, ?, ?)';

//     connection.query(sql, [name, email, age], (err, result) => {
//         if (err) {
//             return res.status(500).send(err.message);
//         }

//         res.status(201).json({
//             message: 'Student inserted successfully',
//             id: result.insertId
//         });
//     });
// };


// // 2. GET /students - Get All Students
// const getAllStudents = (req, res) => {

//     const sql = 'SELECT * FROM Students';

//     connection.query(sql, (err, result) => {
//         if (err) {
//             return res.status(500).send(err.message);
//         }

//         res.status(200).json(result);
//     });
// };


// // 3. GET /students/:id - Get Student By ID
// const getStudentById = (req, res) => {

//     const id = req.params.id;

//     const sql = 'SELECT * FROM Students WHERE id = ?';

//     connection.query(sql, [id], (err, result) => {
//         if (err) {
//             return res.status(500).send(err.message);
//         }

//         if (result.length === 0) {
//             return res.status(404).send('Student not found');
//         }

//         res.status(200).json(result[0]);
//     });
// };


// // 4. PUT /students/:id - Update Student
// const updateStudent = (req, res) => {

//     const id = req.params.id;
//     const { name, email, age } = req.body;

//     const sql = 'UPDATE Students SET name = ?, email = ?, age = ? WHERE id = ?';

//     connection.query(sql, [name, email, age, id], (err, result) => {
//         if (err) {
//             return res.status(500).send(err.message);
//         }

//         if (result.affectedRows === 0) {
//             return res.status(404).send('Student not found');
//         }

//         res.status(200).send('Student updated successfully');
//     });
// };


// // 5. DELETE /students/:id - Delete Student
// const deleteStudent = (req, res) => {

//     const id = req.params.id;

//     const sql = 'DELETE FROM Students WHERE id = ?';

//     connection.query(sql, [id], (err, result) => {
//         if (err) {
//             return res.status(500).send(err.message);
//         }

//         if (result.affectedRows === 0) {
//             return res.status(404).send('Student not found');
//         }

//         res.status(200).send('Student deleted successfully');
//     });
// };


// module.exports = {
//     createStudent,
//     getAllStudents,
//     getStudentById,
//     updateStudent,
//     deleteStudent
// };
