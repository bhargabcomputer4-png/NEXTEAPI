const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "nexivora"
});

db.connect((err)=>{
    if(err){
        console.log("Database Error:", err.message);
    } else {
        console.log("NEXIVORA Database Connected");
    }
});

module.exports = db;
