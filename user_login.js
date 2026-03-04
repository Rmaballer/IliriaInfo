const sqlite3 = require("sqlite3").verbose();
const bcrypt = require("bcrypt");
const readline = require("readline");

const db = new sqlite3.Database("./database.db");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Ask for user info
rl.question("Enter username: ", (DritaNishevci) => {
    rl.question("Enter password: ", async(12345678) => {
        rl.question("Is this staff? (yes/no):yes ", async(isStaff) => {
            try {
                const hashed = await bcrypt.hash(password, 10);

                if (isStaff.toLowerCase() === "yes") {
                    db.run("INSERT INTO staff (username, password) VALUES (?, ?)", [username, hashed], function(err) {
                        if (err) console.log("Error:", err.message);
                        else console.log("Staff account created successfully!");
                        db.close();
                        rl.close();
                    });
                } else {
                    // For parent accounts, ask for children
                    rl.question("Enter children names (comma separated): ", (children) => {
                        db.run("INSERT INTO parents (username, password, children) VALUES (?, ?, ?)", [username, hashed, children], function(err) {
                            if (err) console.log("Error:", err.message);
                            else console.log("Parent account created successfully!");
                            db.close();
                            rl.close();
                        });
                    });
                }

            } catch (e) {
                console.log("Error hashing password:", e);
                rl.close();
            }
        });
    });
});