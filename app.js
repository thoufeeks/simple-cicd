const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send(`
        <h1>Welcome to Cokonet!</h1>
        <h2>DevOps CI/CD Pipeline Demo</h2>
        <p>Successfully deployed using Jenkins, SonarQube and Docker.</p>
    `);
});

app.listen(3000, () => {
    console.log("App running on port 3000");
});
