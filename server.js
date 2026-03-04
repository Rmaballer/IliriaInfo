const express = require("express");
const bcrypt = require("bcrypt");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const db = new sqlite3.Database("./database.db");

// Create users table
db.run(`
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT
)
`);

// Register route (to create staff account)
app.post("/register", async(req, res) => {
    const { username, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    db.run("INSERT INTO users (username, password) VALUES (?, ?)", [username, hashedPassword],
        function(err) {
            if (err) {
                return res.json({ message: "User already exists" });
            }
            res.json({ message: "User registered successfully" });
        }
    );
});

// Login route
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    db.get("SELECT * FROM users WHERE username = ?", [username], async(err, user) => {
        if (!user) {
            return res.json({ message: "User not found" });
        }

        const validPassword = await bcrypt.compare(password, user.password);

        if (validPassword) {
            res.json({ message: "Login successful" });
        } else {
            res.json({ message: "Incorrect password" });
        }
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});