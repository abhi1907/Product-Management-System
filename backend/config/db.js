const mysql = require("mysql2")

const db = mysql.createConnection({
 host: "localhost",
 user: "root",
 password: "Root123@",   // use the password you created
 database: "productdb"
})

db.connect((err)=>{
 if(err){
  console.log("Database connection error:", err)
 }else{
  console.log("MySQL connected")
 }
})

module.exports = db