const user = require('./user');
const department = require('./department');


department.hasMany(user);
user.belongsTo(department);

module.exports = {
    user,
    department
};