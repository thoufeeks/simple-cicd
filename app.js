const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "christmas-data.json");

app.use(express.json({ limit: "20kb" }));

const defaultData = {
  members: [
    { name: "Vipin", role: "Team Manager" },
    { name: "Sheril", role: "Team Manager" }
  ],
  wishes: [],
  appreciations: []
};

function loadData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      return {
        ...defaultData,
        ...JSON.parse(fs.readFileSync(DATA_FILE, "utf8"))
      };
    }
  } catch (error) {
    console.error("Could not read saved data:", error.message);
  }
  return { ...defaultData };
}

let data = loadData();

function saveData() {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error("Could not save data:", error.message);
  }
}

function clean(value, max = 200) {
  return typeof value === "string"
    ? value.trim().slice(0, max)
    : "";
}

app.get("/api/data", (req, res) => {
  res.json(data);
});

app.post("/api/members", (req, res) => {
  const name = clean(req.body.name, 40);

  if (!name) {
    return res.status(400).json({ error: "Please enter a name." });
  }

  const exists = data.members.some(
    member => member.name.toLowerCase() === name.toLowerCase()
  );

  if (exists) {
    return res.status(409).json({ error: "This person is already in the team list." });
  }

  data.members.push({ name, role: "Team Member" });
  saveData();

  res.json({ success: true, members: data.members });
});

app.post("/api/wishes", (req, res) => {
  const name = clean(req.body.name, 40);
  const message = clean(req.body.message, 300);

  if (!name || !message) {
    return res.status(400).json({ error: "Name and wish are required." });
  }

  data.wishes.unshift({
    id: Date.now(),
    name,
    message,
    date: new Date().toISOString()
  });

  data.wishes = data.wishes.slice(0, 100);
  saveData();

  res.json({ success: true, wishes: data.wishes });
});

app.post("/api/appreciations", (req, res) => {
  const from = clean(req.body.from, 40);
  const to = clean(req.body.to, 40);
  const message = clean(req.body.message, 250);

  if (!from || !to || !message) {
    return res.status(400).json({ error: "Please complete all fields." });
  }

  data.appreciations.unshift({
    id: Date.now(),
    from,
    to,
    message,
    date: new Date().toISOString()
  });

  data.appreciations = data.appreciations.slice(0, 100);
  saveData();

  res.json({ success: true, appreciations: data.appreciations });
});

app.get("/", (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Boots UK | Christmas Wonderland</title>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap');

:root {
  --green: #092b25;
  --green2: #10483a;
  --gold: #e8c77a;
  --cream: #fff8e9;
  --white: #fff;
  --muted: #c3d5cc;
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  font-family: 'DM Sans', sans-serif;
  background: var(--green);
  color: var(--cream);
  overflow-x: hidden;
}
.snow {
  position: fixed;
  top: -20px;
  z-index: 10;
  color: white;
  pointer-events: none;
  animation: fall linear forwards;
  opacity: .75;
}
@keyframes fall {
  to { transform: translateY(110vh) translateX(35px); opacity: 0; }
}
nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 22px 7%;
  position: relative;
  z-index: 2;
  border-bottom: 1px solid #ffffff18;
}
.logo {
  font-weight: 800;
  font-size: 21px;
  letter-spacing: 1px;
}
.logo span { color: var(--gold); }
.nav-label {
  font-size: 12px;
  color: var(--muted);
  letter-spacing: 2px;
  text-transform: uppercase;
}
.hero {
  min-height: 570px;
  padding: 85px 20px 75px;
  text-align: center;
  position: relative;
  background:
    radial-gradient(ellipse at 50% 30%, #23634d 0%, transparent 65%),
    linear-gradient(180deg, #0d382e, #092b25);
}
.eyebrow {
  color: var(--gold);
  letter-spacing: 4px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
}
.hero h1 {
  font-family: 'Playfair Display', serif;
  font-size: clamp(48px, 8vw, 88px);
  line-height: 1.05;
  margin: 24px 0 15px;
  color: #fff8e9;
}
.hero h1 span { color: var(--gold); }
.hero p {
  max-width: 570px;
  margin: 0 auto;
  color: var(--muted);
  font-size: 16px;
  line-height: 1.8;
}
.hero-tree {
  font-size: 65px;
  margin: 20px 0 5px;
  filter: drop-shadow(0 0 20px #e8c77a44);
  animation: glow 3s ease-in-out infinite alternate;
}
@keyframes glow {
  from { transform: scale(1); filter: drop-shadow(0 0 10px #e8c77a33); }
  to { transform: scale(1.08); filter: drop-shadow(0 0 25px #e8c77a88); }
}
.countdown {
  display: flex;
  justify-content: center;
  gap: 13px;
  margin-top: 30px;
}
.time-box {
  background: #ffffff12;
  border: 1px solid #e8c77a55;
  border-radius: 12px;
  padding: 13px 17px;
  min-width: 75px;
}
.time-box strong {
  display: block;
  font-size: 27px;
  color: var(--gold);
}
.time-box small {
  color: var(--muted);
  font-size: 10px;
  letter-spacing: 1px;
}
section {
  padding: 75px 7%;
}
.section-heading {
  text-align: center;
  margin-bottom: 38px;
}
.section-heading .eyebrow { margin-bottom: 12px; }
.section-heading h2 {
  font-family: 'Playfair Display', serif;
  font-size: clamp(30px, 5vw, 44px);
  margin: 0 0 12px;
}
.section-heading p {
  color: var(--muted);
  line-height: 1.7;
}
.managers {
  background: #f8f1df;
  color: #153c31;
}
.manager-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 240px));
  justify-content: center;
  gap: 25px;
}
.manager-card {
  text-align: center;
  padding: 30px 20px;
  background: white;
  border-radius: 18px;
  box-shadow: 0 10px 35px #173c3010;
}
.avatar {
  width: 78px;
  height: 78px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  margin: auto auto 15px;
  background: #e8c77a;
  color: #173c30;
  font-size: 30px;
  font-weight: 800;
}
.manager-card h3 { margin: 0 0 5px; font-size: 20px; }
.manager-card p { color: #668075; font-size: 12px; margin: 0; }
.team {
  background: #0e382e;
}
.member-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  max-width: 850px;
  margin: auto;
}
.member {
  border: 1px solid #e8c77a55;
  background: #ffffff0b;
  border-radius: 30px;
  padding: 12px 19px;
  color: var(--cream);
  font-size: 14px;
}
.member.manager {
  background: #e8c77a;
  color: #153c31;
  border-color: var(--gold);
  font-weight: 700;
}
.add-member {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin: 28px auto 0;
  max-width: 420px;
}
input, textarea, select {
  width: 100%;
  padding: 13px 15px;
  border-radius: 9px;
  border: 1px solid #d7dfd9;
  background: #fff;
  font: inherit;
  color: #153c31;
  outline: none;
}
input:focus, textarea:focus, select:focus {
  border-color: #c4a451;
  box-shadow: 0 0 0 3px #e8c77a33;
}
button {
  border: 0;
  border-radius: 9px;
  padding: 13px 19px;
  background: var(--gold);
  color: #173c30;
  font-weight: 800;
  cursor: pointer;
  font: inherit;
  transition: .2s;
}
button:hover { transform: translateY(-2px); filter: brightness(1.06); }
.add-member button { white-space: nowrap; }
.wall {
  background: #092b25;
}
.content-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 25px;
  max-width: 1050px;
  margin: auto;
}
.panel {
  background: #ffffff0b;
  border: 1px solid #ffffff20;
  border-radius: 18px;
  padding: 26px;
}
.panel h3 {
  font-family: 'Playfair Display', serif;
  font-size: 25px;
  margin: 0 0 8px;
}
.panel .hint {
  color: var(--muted);
  font-size: 13px;
  margin-bottom: 20px;
}
.form-group { margin-bottom: 12px; }
textarea { min-height: 95px; resize: vertical; }
.panel button { width: 100%; margin-top: 5px; }
.post-list {
  display: grid;
  gap: 12px;
  margin-top: 20px;
  max-height: 310px;
  overflow-y: auto;
}
.post {
  padding: 15px;
  border-radius: 12px;
  background: #ffffff12;
  border-left: 3px solid var(--gold);
}
.post strong { color: var(--gold); font-size: 13px; }
.post p { color: #f2f4e9; line-height: 1.6; margin: 7px 0 0; font-size: 14px; overflow-wrap: anywhere; }
.empty { color: #b9c9bf; font-size: 13px; text-align: center; padding: 15px 0; }
.surprise {
  background: linear-gradient(135deg, #164c3c, #0a2b24);
  text-align: center;
}
.gift {
  font-size: 80px;
  display: inline-block;
  cursor: pointer;
  transition: .3s;
  filter: drop-shadow(0 10px 20px #0005);
}
.gift:hover { transform: rotate(-10deg) scale(1.12); }
#giftMessage {
  color: var(--gold);
  font-family: 'Playfair Display', serif;
  font-size: 24px;
  margin-top: 20px;
  min-height: 35px;
}
footer {
  text-align: center;
  padding: 35px 20px;
  border-top: 1px solid #ffffff20;
  color: #b7c9bf;
  font-size: 12px;
  line-height: 2;
}
footer span { color: var(--gold); }
.toast {
  position: fixed;
  bottom: 25px;
  left: 50%;
  transform: translateX(-50%);
  background: #f8f1df;
  color: #153c31;
  padding: 13px 20px;
  border-radius: 10px;
  z-index: 20;
  box-shadow: 0 8px 30px #0005;
  display: none;
  max-width: 90%;
  text-align: center;
}
@media(max-width:700px) {
  nav { padding: 18px 5%; }
  .nav-label { font-size: 9px; letter-spacing: 1px; }
  section { padding: 55px 5%; }
  .content-grid { grid-template-columns: 1fr; }
  .hero { min-height: 540px; padding-top: 70px; }
  .manager-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .manager-card { padding: 23px 10px; }
  .countdown { gap: 7px; }
  .time-box { min-width: 62px; padding: 11px 8px; }
  .time-box strong { font-size: 22px; }
  .add-member { flex-direction: column; }
}
</style>
</head>
<body>

<nav>
  <div class="logo">BOOTS <span>✦</span> UST</div>
  <div class="nav-label">Boots UK Team Celebration · 2026</div>
</nav>

<header class="hero">
  <div class="eyebrow">A little magic. A lot of memories.</div>
  <div class="hero-tree">🎄</div>
  <h1>Merry <span>Christmas!</span></h1>
  <p>
    One team. Different talents. Countless memories.
    This Christmas, let's celebrate the people who make
    every day a little more special.
  </p>
  <div class="countdown" id="countdown">
    <div class="time-box"><strong id="days">--</strong><small>DAYS</small></div>
    <div class="time-box"><strong id="hours">--</strong><small>HOURS</small></div>
    <div class="time-box"><strong id="minutes">--</strong><small>MINUTES</small></div>
    <div class="time-box"><strong id="seconds">--</strong><small>SECONDS</small></div>
  </div>
  <p style="margin-top:15px;font-size:11px;letter-spacing:2px;">COUNTING DOWN TO CHRISTMAS · DECEMBER 25</p>
</header>

<section class="managers">
  <div class="section-heading">
    <div class="eyebrow">The people who lead us</div>
    <h2>Our Team Managers</h2>
    <p>A special Christmas shout-out to the people guiding our journey.</p>
  </div>
  <div class="manager-grid">
    <div class="manager-card">
      <div class="avatar">V</div>
      <h3>Vipin</h3>
      <p>TEAM MANAGER</p>
    </div>
    <div class="manager-card">
      <div class="avatar">S</div>
      <h3>Sheril</h3>
      <p>TEAM MANAGER</p>
    </div>
  </div>
</section>

<section class="team">
  <div class="section-heading">
    <div class="eyebrow">Better together</div>
    <h2>The Boots UK Family</h2>
    <p>Every person makes this team what it is. Add your name and be part of the celebration!</p>
  </div>
  <div class="member-grid" id="members">
    <div class="member manager">⭐ Vipin · Manager</div>
    <div class="member manager">⭐ Sheril · Manager</div>
  </div>
  <div class="add-member">
    <input id="memberName" placeholder="Enter your name..." maxlength="40">
    <button onclick="addMember()">+ Add Me</button>
  </div>
</section>

<section class="wall">
  <div class="section-heading">
    <div class="eyebrow">Spread some happiness</div>
    <h2>Make Someone's Christmas</h2>
    <p>Leave a wish, appreciate a teammate, and make a memory together.</p>
  </div>

  <div class="content-grid">
    <div class="panel">
      <h3>🎄 Wall of Wishes</h3>
      <div class="hint">Share a Christmas wish with the entire team.</div>
      <div class="form-group">
        <input id="wishName" placeholder="Your name" maxlength="40">
      </div>
      <div class="form-group">
        <textarea id="wishMessage" placeholder="Write your Christmas wish..." maxlength="300"></textarea>
      </div>
      <button onclick="postWish()">Post My Wish ✨</button>
      <div class="post-list" id="wishList">
        <div class="empty">Your team's wishes will appear here.</div>
      </div>
    </div>

    <div class="panel">
      <h3>💛 Appreciation Corner</h3>
      <div class="hint">Give a teammate a little recognition. Everyone deserves it!</div>
      <div class="form-group">
        <input id="fromName" placeholder="Your name" maxlength="40">
      </div>
      <div class="form-group">
        <select id="toName">
          <option value="">Choose a teammate</option>
        </select>
      </div>
      <div class="form-group">
        <textarea id="appreciationMessage" placeholder="Why do you appreciate this person?" maxlength="250"></textarea>
      </div>
      <button onclick="postAppreciation()">Send Appreciation 💛</button>
      <div class="post-list" id="appreciationList">
        <div class="empty">Your team's shout-outs will appear here.</div>
      </div>
    </div>
  </div>
</section>

<section class="surprise">
  <div class="eyebrow">A little something for everyone</div>
  <h2 style="font-family:'Playfair Display',serif;font-size:36px;">Your Christmas Surprise</h2>
  <p style="color:var(--muted);">Every great team deserves a little magic. Tap the gift!</p>
  <div class="gift" onclick="openGift()">🎁</div>
  <div id="giftMessage"></div>
</section>

<footer>
  Made with <span>♥</span> and Christmas magic.<br>
  <strong>Boots UK – UST Team</strong><br>
  <span>One Team. One Celebration. Many Memories.</span>
</footer>

<div class="toast" id="toast"></div>

<script>
const $ = id => document.getElementById(id);

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.style.display = "block";
  setTimeout(() => toast.style.display = "none", 2800);
}

async function api(url, body) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Something went wrong.");
  return result;
}

function addTextElement(parent, tag, text, className) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (className) el.className = className;
  parent.appendChild(el);
  return el;
}

function renderMembers(members) {
  const container = $("members");
  const select = $("toName");
  container.replaceChildren();
  select.replaceChildren();

  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Choose a teammate";
  select.appendChild(placeholder);

  members.forEach(member => {
    const isManager = member.role === "Team Manager";
    const chip = document.createElement("div");
    chip.className = "member" + (isManager ? " manager" : "");
    chip.textContent = (isManager ? "⭐ " : "🎄 ") +
      member.name + (isManager ? " · Manager" : "");
    container.appendChild(chip);

    const option = document.createElement("option");
    option.value = member.name;
    option.textContent = member.name;
    select.appendChild(option);
  });
}

function renderWishes(wishes) {
  const list = $("wishList");
  list.replaceChildren();

  if (!wishes.length) {
    addTextElement(list, "div", "Be the first to share a Christmas wish!", "empty");
    return;
  }

  wishes.forEach(wish => {
    const card = document.createElement("div");
    card.className = "post";
    addTextElement(card, "strong", "🎄 " + wish.name);
    addTextElement(card, "p", wish.message);
    list.appendChild(card);
  });
}

function renderAppreciations(posts) {
  const list = $("appreciationList");
  list.replaceChildren();

  if (!posts.length) {
    addTextElement(list, "div", "Be the first to appreciate a teammate!", "empty");
    return;
  }

  posts.forEach(post => {
    const card = document.createElement("div");
    card.className = "post";
    addTextElement(card, "strong", "💛 " + post.from + " → " + post.to);
    addTextElement(card, "p", post.message);
    list.appendChild(card);
  });
}

async function refreshData() {
  try {
    const response = await fetch("/api/data");
    if (!response.ok) throw new Error("Could not load team data.");
    const data = await response.json();
    renderMembers(data.members || []);
    renderWishes(data.wishes || []);
    renderAppreciations(data.appreciations || []);
  } catch (error) {
    showToast(error.message);
  }
}

async function addMember() {
  const name = $("memberName").value.trim();
  if (!name) return showToast("Please enter your name.");

  try {
    await api("/api/members", { name });
    $("memberName").value = "";
    await refreshData();
    showToast("Welcome to the Christmas celebration! 🎄");
  } catch (error) {
    showToast(error.message);
  }
}

async function postWish() {
  const name = $("wishName").value.trim();
  const message = $("wishMessage").value.trim();

  if (!name || !message) return showToast("Please enter your name and wish.");

  try {
    await api("/api/wishes", { name, message });
    $("wishName").value = "";
    $("wishMessage").value = "";
    await refreshData();
    showToast("Your wish has been shared! ✨");
  } catch (error) {
    showToast(error.message);
  }
}

async function postAppreciation() {
  const from = $("fromName").value.trim();
  const to = $("toName").value;
  const message = $("appreciationMessage").value.trim();

  if (!from || !to || !message) {
    return showToast("Please complete all appreciation fields.");
  }

  try {
    await api("/api/appreciations", { from, to, message });
    $("fromName").value = "";
    $("toName").value = "";
    $("appreciationMessage").value = "";
    await refreshData();
    showToast("A little happiness has been shared! 💛");
  } catch (error) {
    showToast(error.message);
  }
}

function updateCountdown() {
  const now = new Date();
  let christmas = new Date(now.getFullYear(), 11, 25, 0, 0, 0);

  if (now >= christmas) {
    christmas = new Date(now.getFullYear() + 1, 11, 25, 0, 0, 0);
  }

  const diff = christmas - now;
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  $("days").textContent = days;
  $("hours").textContent = hours;
  $("minutes").textContent = minutes;
  $("seconds").textContent = seconds;
}

const surprises = [
  "You are the reason this team shines. Merry Christmas! ❤️",
  "Wishing you success, happiness and endless opportunities! ✨",
  "May your holidays be full of laughter, love and good memories! 🎄",
  "The best gift is being part of an amazing team. Thank you! 💛",
  "Here's to more teamwork, more achievements and more celebrations! 🥂"
];

function openGift() {
  const message = surprises[Math.floor(Math.random() * surprises.length)];
  $("giftMessage").textContent = message;
  $("giftMessage").animate(
    [{ opacity: 0, transform: "translateY(10px)" },
     { opacity: 1, transform: "translateY(0)" }],
    { duration: 500 }
  );
  for (let i = 0; i < 12; i++) makeSnow(true);
}

function makeSnow(burst = false) {
  const snow = document.createElement("div");
  snow.className = "snow";
  snow.textContent = ["❄", "✦", "•"][Math.floor(Math.random() * 3)];
  snow.style.left = Math.random() * 100 + "vw";
  snow.style.fontSize = (Math.random() * 12 + 8) + "px";
  snow.style.animationDuration = (burst ? 2 : Math.random() * 5 + 5) + "s";
  document.body.appendChild(snow);
  setTimeout(() => snow.remove(), burst ? 2200 : 11000);
}

setInterval(() => makeSnow(), 450);
setInterval(updateCountdown, 1000);
updateCountdown();
refreshData();

// Refresh shared team content so other teammates' posts appear.
setInterval(refreshData, 15000);
</script>
</body>
</html>`);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("🎄 Boots UK Christmas Wonderland running on port " + PORT);
});
