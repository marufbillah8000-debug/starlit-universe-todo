require("dotenv").config();

console.log("Password loaded:", typeof process.env.DB_PASSWORD);

const express = require("express");
const pool = require("./db");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Todo API is running!");
});

app.get("/db-test", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Database connection failed");
    }
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});