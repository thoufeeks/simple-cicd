const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ProdemyX | Beyond Labs. Into Production.</title>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #080e1c;
    color: #ffffff;
    min-height: 100vh;
}

nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 25px 8%;
    border-bottom: 1px solid #1c2940;
}

.logo {
    font-size: 27px;
    font-weight: bold;
    color: #38bdf8;
}

nav a {
    color: #cbd5e1;
    text-decoration: none;
    margin-left: 25px;
    font-size: 14px;
}

.hero {
    text-align: center;
    padding: 110px 20px 80px;
    background: radial-gradient(
        circle at top,
        #16345b 0%,
        #080e1c 65%
    );
}

.tag {
    display: inline-block;
    border: 1px solid #2563eb;
    color: #7dd3fc;
    padding: 9px 18px;
    border-radius: 30px;
    font-size: 13px;
    margin-bottom: 30px;
}

h1 {
    font-size: clamp(40px, 7vw, 72px);
    line-height: 1.1;
    margin-bottom: 25px;
}

h1 span {
    color: #38bdf8;
}

.hero p {
    color: #a6b4ca;
    font-size: 17px;
    line-height: 1.8;
    max-width: 650px;
    margin: auto;
}

.btn {
    display: inline-block;
    margin-top: 35px;
    padding: 15px 28px;
    background: #0284c7;
    color: white;
    text-decoration: none;
    border-radius: 8px;
    font-weight: bold;
}

.section {
    padding: 65px 8%;
    text-align: center;
}

.section h2 {
    font-size: 32px;
    margin-bottom: 15px;
}

.subtitle {
    color: #94a3b8;
    margin-bottom: 40px;
}

.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 22px;
}

.card {
    background: #111c30;
    border: 1px solid #24334c;
    padding: 30px 22px;
    border-radius: 14px;
    text-align: left;
    transition: 0.3s;
}

.card:hover {
    transform: translateY(-6px);
    border-color: #38bdf8;
}

.card h3 {
    color: #38bdf8;
    margin-bottom: 15px;
}

.card p {
    color: #a6b4ca;
    line-height: 1.7;
    font-size: 14px;
}

.status {
    margin: 30px 8% 60px;
    background: #102b28;
    border: 1px solid #166534;
    padding: 25px;
    border-radius: 12px;
    text-align: center;
}

.status span {
    color: #4ade80;
    font-weight: bold;
}

footer {
    text-align: center;
    border-top: 1px solid #1c2940;
    padding: 30px;
    color: #64748b;
    font-size: 13px;
}

@media(max-width: 600px) {
    nav {
        padding: 20px;
    }

    nav a {
        margin-left: 10px;
        font-size: 12px;
    }

    .hero {
        padding-top: 75px;
    }
}
</style>
</head>

<body>

<nav>
    <div class="logo">ProdemyX.</div>
    <div>
        <a href="#about">About</a>
        <a href="#technology">Technology</a>
    </div>
</nav>

<section class="hero">
    <div class="tag">NEXT GENERATION TECHNOLOGY ACADEMY</div>

    <h1>Beyond Labs.<br><span>Into Production.</span></h1>

    <p>
        Learn, build and engineer real-world technology solutions.
        Experience the future of Cloud, DevOps and Artificial Intelligence
        through production-oriented engineering.
    </p>

    <a href="#technology" class="btn">Explore Technologies →</a>
</section>

<section class="section" id="technology">
    <h2>Engineering the Future</h2>
    <p class="subtitle">
        Build skills that matter in the real technology world.
    </p>

    <div class="cards">
        <div class="card">
            <h3>☁ Cloud Engineering</h3>
            <p>Design, deploy and manage scalable cloud infrastructure.</p>
        </div>

        <div class="card">
            <h3>⚙ DevOps Engineering</h3>
            <p>Automate CI/CD, containerization and infrastructure workflows.</p>
        </div>

        <div class="card">
            <h3>🤖 Artificial Intelligence</h3>
            <p>Build intelligent applications and explore AI-powered systems.</p>
        </div>

        <div class="card">
            <h3>🚀 Platform Engineering</h3>
            <p>Build reliable platforms for modern application delivery.</p>
        </div>
    </div>
</section>

<section class="status" id="about">
    <p>● Application Status: <span>ONLINE</span></p>
    <p style="color:#a6b4ca; margin-top:10px;">
        Successfully deployed through Jenkins CI/CD and Docker.
    </p>
</section>

<footer>
    © 2026 ProdemyX. Beyond Labs. Into Production.
    <br><br>
    Built with Node.js & Express | CI/CD Deployment Demo
</footer>

</body>
</html>
    `);
});

app.listen(3000, "0.0.0.0", () => {
    console.log("ProdemyX website running on port 3000");
});
 
