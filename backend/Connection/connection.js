// const mysql = require("mysql")
// const connection = mysql.createConnection({
//     host:'localhost',
//     user:"root",
//     password:'',
//     database:'myschool'
// });


// connection.connect((err)=>{
//     if(err){
//         console.log("error in connection");
//     }else{
//         console.log("connection succesfully");
//     }
// })

// module.exports = connection;





const mysql = require("mysql2");

const connection = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: { rejectUnauthorized: false },
    waitForConnections: true,
    connectionLimit: 10
});

connection.getConnection((err, conn) => {
    if (err) {
        console.log("error in connection", err.message);
    } else {
        console.log("connection succesfully");
        conn.release();
    }
});

module.exports = connection;