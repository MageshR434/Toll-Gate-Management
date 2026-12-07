const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());


// ADD VEHICLE DETAILS
app.post("/addtoll", (req, res) => {

    const { regno, vehitype, gate, cost, date } = req.body;

    console.log("Received Data:", req.body);

    const sql = `
        INSERT INTO toll (regno, vehitype, gate, cost, date)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [regno, vehitype, gate, cost, date], (err, result) => {

        if (err) {
            console.log("Insert Error:", err);
            return res.status(500).send(err.message);
        }

        res.send("Payment Saved Successfully");

    });

});


// GET ALL RECORDS
app.get("/gettoll", (req, res) => {

    db.query("SELECT * FROM toll", (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).send(err.message);
        }

        res.json(result);

    });

});


// SEARCH VEHICLE
app.get("/search/:regno", (req, res) => {

    const value = req.params.regno;

    db.query(
        "SELECT * FROM toll WHERE regno LIKE ?",
        [`%${value}%`],
        (err, result) => {

            if (err) {
                return res.status(500).send(err.message);
            }

            res.json(result);

        }
    );

});


// FILTER VEHICLE
app.get("/vehicle/:type", (req, res) => {

    db.query(
        "SELECT * FROM toll WHERE vehitype = ?",
        [req.params.type],
        (err, result) => {

            if (err) {
                return res.status(500).send(err.message);
            }

            res.json(result);

        }
    );

});


// FILTER GATE
app.get("/gate/:gate", (req, res) => {

    db.query(
        "SELECT * FROM toll WHERE gate = ?",
        [req.params.gate],
        (err, result) => {

            if (err) {
                return res.status(500).send(err.message);
            }

            res.json(result);

        }
    );

});


app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});