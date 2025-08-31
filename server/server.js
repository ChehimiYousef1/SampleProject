const mysql = require('mysql');
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const port = 3000;

// Use your PC IP here
const db = mysql.createConnection({
    host: "192.168.0.116", // your PC IP
    user: "nodeuser",       // user you created
    password: "password123", // password you set
    database: "students"
});

db.connect((err) => {
    if (err) {
        console.error("MySQL connection error:", err);
        process.exit(1);
    } else {
        console.log("Connected to MySQL database");

        app.listen(port, () => {
            console.log("Server is listening on port " + port);
        });
    }
});
