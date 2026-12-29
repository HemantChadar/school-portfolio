const mysql = require("mysql")
const connection = mysql.createConnection({
    host:'localhost',
    user:"root",
    password:'',
    database:'myschool'
});


connection.connect((err)=>{
    if(err){
        console.log("error in connection");
    }else{
        console.log("connection succesfully");
    }
})

module.exports = connection;