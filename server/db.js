const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "tollgate"
});

db.connect((err) => {

    if (err) {
        console.log("Database Error:", err.message);
    }
    else {
        console.log("MySQL Connected Successfully");
    }

});

module.exports = db;