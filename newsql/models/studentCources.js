const {sequelize, DataTypes} = require('../config/db');
const student = require('./student');
const sequelize = require('../utils/connectDB');


const studentCourse = sequelize.define('StudentCourse',{
    id: {
        primaryKey: true,
        type: DataTypes.INTEGER,
        autoIncrement: true
    }
});

const addStudentToCourse = async (studentId, courseId) => {
    try {
        const {studentId, courseId} =res.body;
        const student = await student.findByPk(studentId);
        const course = await course.findAll({where: {id: courseId}});

       await student.addCourse(course);
       const updatedStudent = await student.findByPk(studentId, {include: course}); 
       res.status(200).json({message: 'Student added to course successfully', student: updatedStudent});
        
    } catch (error) {
        console.error('Error adding student to course:', error);
        throw error;
    }
};

module.exports ={
    addStudentToCourse,

}