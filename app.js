
const express = require("express");
const app = express();

app.get("/", (req, res) => {
res.send(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Christmas Wonderland 🎄</title>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #071b19;
    color: white;
    overflow-x: hidden;
}

.snow {
    position: fixed;
    top: -10px;
    color: white;
    z-index: 10;
    pointer-events: none;
    animation: snowfall linear infinite;
}

@keyframes snowfall {
    to {
        transform: translateY(110vh) rotate(360deg);
    }
}

header {
    padding: 25px 8%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #ffffff20;
}

.logo {
    font-size: 25px;
    font-weight: bold;
    color: #facc75;
}

nav a {
    color: #eee;
    text-decoration: none;
    margin-left: 25px;
    font-size: 14px;
}

.hero {
    min-height: 650px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 70px 20px;
    background:
      radial-gradient(ellipse at center, #17533b 0%, #071b19 70%);
}

.badge {
    color: #fbd38d;
    border: 1px solid #d6a94c;
    border-radius: 30px;
    padding: 10px 22px;
    letter-spacing: 2px;
    font-size: 12px;
    margin-bottom: 25px;
}

h1 {
    font-family: Georgia, serif;
    font-size: clamp(48px, 9vw, 90px);
    line-height: 1.1;
    color: #fff5df;
    text-shadow: 0 0 30px #e9b94950;
}

h1 span {
    color: #e7bd69;
}

.hero p {
    max-width: 600px;
    color: #d5e5d9;
    line-height: 1.9;
    margin-top: 25px;
    font-size: 17px;
}

.tree {
    font-size: 100px;
    margin: 25px 0;
    animation: glow 2s infinite alternate;
}

@keyframes glow {
    from { filter: drop-shadow(0 0 8px #e6b94d); }
    to { filter: drop-shadow(0 0 28px #e6b94d); }
}

.btn {
    display: inline-block;
    background: linear-gradient(135deg, #e5bd69, #b88b37);
    color: #172c20;
    text-decoration: none;
    padding: 16px 32px;
    border-radius: 35px;
    font-weight: bold;
    margin-top: 30px;
    border: none;
    cursor: pointer;
    transition: .3s;
}

.btn:hover {
    transform: scale(1.06);
    box-shadow: 0 0 25px #e5bd6960;
}

.section {
    padding: 75px 8%;
    text-align: center;
}

.section h2 {
    font-family: Georgia, serif;
    color: #f4d48c;
    font-size: 38px;
    margin-bottom: 15px;
}

.subtitle {
    color: #b7ccc0;
    margin-bottom: 40px;
}

.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 22px;
}

.card {
    background: linear-gradient(145deg, #123c30, #0c2923);
    padding: 35px 22px;
    border: 1px solid #d6ad5a35;
    border-radius: 18px;
    transition: .3s;
}

.card:hover {
    transform: translateY(-8px);
    border-color: #e5bd69;
}

.card .icon {
    font-size: 45px;
    margin-bottom: 20px;
}

.card h3 {
    color: #f2d28b;
    margin-bottom: 12px;
}

.card p {
    color: #b9cec2;
    line-height: 1.7;
    font-size: 14px;
}

.countdown {
    background: #102f26;
    padding: 55px 20px;
    text-align: center;
    margin: 30px 8%;
    border-radius: 20px;
    border: 1px solid #d6ad5a50;
}

.timer {
    display: flex;
    justify-content: center;
    gap: 18px;
    margin-top: 30px;
    flex-wrap: wrap;
}

.time-box {
    background: #071b19;
    padding: 20px;
    min-width: 85px;
    border-radius: 12px;
}

.time-box strong {
    display: block;
    font-size: 32px;
    color: #eac776;
}

.time-box small {
    color: #a9c4b2;
}

.gift {
    font-size: 85px;
    cursor: pointer;
    display: inline-block;
    transition: .4s;
    margin: 20px;
}

.gift:hover {
    transform: rotate(-15deg) scale(1.15);
}

#giftMessage {
    color: #f4d48c;
    font-size: 20px;
    margin-top: 15px;
    min-height: 30px;
}

footer {
    padding: 35px;
    text-align: center;
    border-top: 1px solid #ffffff20;
    color: #9eb5a7;
    line-height: 2;
}

@media(max-width:600px) {
    header { padding: 20px; }
    nav a { margin-left: 10px; font-size: 12px; }
    .hero { min-height: 580px; }
    .section { padding: 55px 20px; }
}
</style>
</head>

<body>

<header>
    <div class="logo">🎄 Christmas Wonderland Trivandrum.. </div>
    <nav>
        <a href="#home">Home</a>
        <a href="#magic">Christmas Magic</a>
        <a href="#gift">Surprise</a>
    </nav>
</header>

<section class="hero" id="home">

    <div class="badge">✨ THE MOST WONDERFUL TIME OF THE YEAR ✨</div>

    <h1>Merry <span>Christmas!</span></h1>

    <div class="tree">🎄</div>

    <p>
        May your days be filled with warmth, your home with laughter,
        and your heart with endless happiness.
        Let the magic of Christmas bring beautiful moments
        and unforgettable memories.
    </p>

    <a href="#magic" class="btn">Explore the Magic ✨</a>

</section>

<section class="section" id="magic">

    <h2>The Christmas Spirit</h2>
    <p class="subtitle">A little magic makes everything wonderful.</p>

    <div class="cards">

        <div class="card">
            <div class="icon">🎅</div>
            <h3>Santa's Arrival</h3>
            <p>Believe in the magic, spread happiness and make every moment special.</p>
        </div>

        <div class="card">
            <div class="icon">🎁</div>
            <h3>Gifts of Love</h3>
            <p>The best gifts are the people we love and the memories we create.</p>
        </div>

        <div class="card">
            <div class="icon">❄️</div>
            <h3>Winter Magic</h3>
            <p>Let the sparkling snow and festive lights fill the world with wonder.</p>
        </div>

        <div class="card">
            <div class="icon">❤️</div>
            <h3>Spread Kindness</h3>
            <p>Share a smile, help someone and make this Christmas meaningful.</p>
        </div>

    </div>

</section>

<section class="countdown">
    <h2>🎄 Christmas Countdown</h2>
    <p class="subtitle">The magic is almost here!</p>

    <div class="timer">
        <div class="time-box">
            <strong id="days">00</strong>
            <small>Days</small>
        </div>
        <div class="time-box">
            <strong id="hours">00</strong>
            <small>Hours</small>
        </div>
        <div class="time-box">
            <strong id="minutes">00</strong>
            <small>Minutes</small>
        </div>
        <div class="time-box">
            <strong id="seconds">00</strong>
            <small>Seconds</small>
        </div>
    </div>
</section>

<section class="section" id="gift">
    <h2>A Special Christmas Surprise</h2>
    <p class="subtitle">There is a little gift waiting just for you!</p>

    <div class="gift" onclick="openGift()">🎁</div>

    <div id="giftMessage">Tap the gift to unwrap your surprise!</div>
</section>

<footer>
    <p>🎄 Merry Christmas & Happy New Year! 🎄</p>
    <p>Made with ❤️ to spread happiness.</p>
    <p>© 2026 Christmas Wonderland</p>
</footer>

<script>

// Snowfall animation
for (let i = 0; i < 55; i++) {
    const snow = document.createElement("div");
    snow.className = "snow";
    snow.innerHTML = "❄";
    snow.style.left = Math.random() * 100 + "vw";
    snow.style.fontSize = (Math.random() * 12 + 8) + "px";
    snow.style.opacity = Math.random();
    snow.style.animationDuration = (Math.random() * 8 + 5) + "s";
    snow.style.animationDelay = Math.random() * 8 + "s";
    document.body.appendChild(snow);
}

// Christmas countdown
function updateCountdown() {
    const now = new Date();
    let year = now.getFullYear();
    let target = new Date(year, 11, 25);

    if (now >= target) {
        target = new Date(year + 1, 11, 25);
    }

    const diff = target - now;

    document.getElementById("days").textContent =
        Math.floor(diff / 86400000);

    document.getElementById("hours").textContent =
        Math.floor((diff / 3600000) % 24);

    document.getElementById("minutes").textContent =
        Math.floor((diff / 60000) % 60);

    document.getElementById("seconds").textContent =
        Math.floor((diff / 1000) % 60);
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Gift surprise
function openGift() {
    document.getElementById("giftMessage").innerHTML =
        "🎉 Surprise! Wishing you love, joy, peace and endless happiness! ❤️";

    document.querySelector(".gift").innerHTML = "🎊";
}

</script>

</body>
</html>`);
});

app.listen(3000, "0.0.0.0", () => {
    console.log("🎄 Christmas Wonderland running on port 3000!");
});
