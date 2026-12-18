
// Intentionally vulnerable code for SonarQube demonstration

const express = require("express");
const app = express();

// 1. Hardcoded credentials
const DB_PASSWORD = "admin123";
const API_KEY = "my-secret-api-key";

// 2. Insecure HTTP connection
const API_URL = "http://example.com/api";

// 3. SQL Injection vulnerability
app.get("/user", (req, res) => {
    const username = req.query.username;

    const query =
        "SELECT * FROM users WHERE username = '" + username + "'";

    console.log("Executing query:", query);

    res.send("User fetched successfully");
});

// 4. Hardcoded sensitive information
app.get("/config", (req, res) => {
    res.json({
        username: "admin",
        password: DB_PASSWORD,
        apiKey: API_KEY
    });
});

// 5. Potential cross-site scripting (XSS)
app.get("/hello", (req, res) => {
    const name = req.query.name;

    res.send("<h1>Hello " + name + "</h1>");
});

// 6. Debug information exposure
app.get("/debug", (req, res) => {
    res.send({
        environment: process.env,
        databasePassword: DB_PASSWORD
    });
});

app.listen(3000, () => {
    console.log("Application running on port 3000");
});
