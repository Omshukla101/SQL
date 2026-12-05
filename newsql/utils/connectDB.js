const { Sequelize } = require('sequelize');
const sequelize=new Sequelize('students','root','8977',{


    host:'localhost',
    dialect:'mysql'
});

(async ()=> {
    try {
        await sequelize.authenticate();
        console.log('db connected succesfully1');
    }

    catch (err) {
        console.error('unable to connect to the database:', err);
    }
})();

module.exports=sequelize;




































// const mysql=require('mysql2');


// const connection = mysql.createConnection({
//     host:'localhost',
//     user:'root',
//     password:'8977',    
//     database:'students'
// })

// connection.connect((err)=>{
//     if(err){
//         console.log(err.message)

//     }
//     console.log('db connected succesfully');
    
//    const createtable=`CREATE TABLE IF NOT EXISTS Students (
//     id INT PRIMARY KEY AUTO_INCREMENT,
//     name VARCHAR(255) NOT NULL,
//     email VARCHAR(255) NOT NULL,
//     age INT
// )`;

//             connection.query(createtable, (err) => {
//                 if (err) {
//                     console.log("Error creating table:", err);
//                     return;
//                 }
//                 console.log('table created');
//             });
//         });
// module.exports = connection;