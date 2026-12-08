const user = require('./user');
const department = require('./department');
const studentCourse = require('./studentCources');
const student = require('./student');
const course = require('./cources');

// one to one
student.belongsTo(user);
user.hasOne(student);

// one to many relationship between department and user
department.hasMany(user);
user.belongsTo(department);


// many to many relationship between student and course
student.belongsToMany(course,{through: studentCourse});
course.belongsToMany(student, { through: studentCourse });  

module.exports = {
    user,
    department,
    student,
    course,
    studentCourse
};