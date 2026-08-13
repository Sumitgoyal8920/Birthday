/* ============================================================
   Neha ke liye - Birthday website
   ============================================================ */

const hero = document.getElementById("hero");
const main = document.getElementById("main");

/* ---------- Begin button scrolls into the site ---------- */

document.getElementById("begin").addEventListener("click", () => {
  main.scrollIntoView({ behavior: "smooth" });
  createHearts(8);
});

/* ---------- Letter typewriter ---------- */

const letterText = [
  "Today isn't just your birthday. For me, it is the day the universe decided to give me the best thing it had — you.",
  "",
  "Do you know why I love you, Neha? Not because of how beautiful you look, not because of your smile — though both could stop my world. I love you because when I am with you, I am the best version of myself. You make me want to be a better person, every single day.",
  "",
  "I remember the first time you spoke to me. I couldn't stop smiling for days. And I thought — how does someone even get this lucky? Because trust me, meeting you was never a coincidence. It was the most beautiful chapter of my life, written by God himself.",
  "",
  "I don't have a lot to offer, Neha. No big promises, no fancy words. But I have a heart that beats only for you, a hand that will hold yours in every storm, and a promise that no matter how hard life gets, I will never let you walk alone.",
  "",
  "I am not asking for a lifetime, not yet. I am just asking for a chance — a chance to make you smile every single day, to love you the way you deserve, to grow old beside you holding your hand. Because my home isn't a place... my home is you.",
  "",
  "So on this birthday, my only wish is you. Happy Birthday, my Jaan. Please stay, not just today — but for the rest of my life. ❤️",
  "",
  "And there's one thing I've been waiting for... the day you say those words back to me. Because I love you, babu. I really, truly do. So I'll wait for you — not in a hurry, not with pressure, but with all my heart — for the day you look me in the eye and tell me you love me too. ❤️🥺"
];

let li = 0;
const letterEl = document.getElementById("letterText");

function typeLetter() {
  if (li >= letterText.length) return;
  const line = document.createElement("div");
  line.textContent = "";
  letterEl.appendChild(line);
  typeLine(line, letterText[li]);
}

function typeLine(line, text, ci = 0) {
  if (ci <= text.length) {
    line.textContent = text.slice(0, ci);
    setTimeout(() => typeLine(line, text, ci + 1), 14);
  } else {
    li++;
    setTimeout(typeLetter, 260);
  }
}

const letterObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !letterEl.dataset.started) {
    letterEl.dataset.started = "1";
    setTimeout(typeLetter, 500);
  }
}, { threshold: 0.3 });

letterObserver.observe(letterEl);

/* ---------- Stats counter ---------- */

function animateCount(id, target) {
  let cur = 0;
  const step = Math.max(1, Math.ceil(target / 70));
  const timer = setInterval(() => {
    cur += step;
    if (cur >= target) {
      cur = target;
      clearInterval(timer);
    }
    document.getElementById(id).textContent = cur;
  }, 30);
}

const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    animateCount("s1", 365);
    animateCount("s2", 1000);
    statsObserver.disconnect();
  }
}, { threshold: 0.4 });

statsObserver.observe(document.querySelector(".stats"));

/* ---------- Floating hearts ---------- */

const heartEmojis = ["❤️", "💕", "💖", "💗", "💘", "🌹"];

function createHearts(n = 10) {
  for (let i = 0; i < n; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.className = "particle";
      heart.innerHTML = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.fontSize = 12 + Math.random() * 20 + "px";
      heart.style.animationDuration = 3.5 + Math.random() * 4 + "s";
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 8000);
    }, i * 120);
  }
}

setInterval(() => createHearts(3), 2500);

/* ---------- Canvas stars ---------- */

const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");
let stars = [];

function sizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

sizeCanvas();
window.addEventListener("resize", sizeCanvas);

function initStars() {
  stars = [];
  const count = Math.min(120, Math.floor(window.innerWidth / 12));
  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.3,
      s: Math.random() * 0.4 + 0.1,
      o: Math.random()
    });
  }
}

initStars();

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const st of stars) {
    st.y -= st.s;
    if (st.y < -5) {
      st.y = canvas.height + 5;
      st.x = Math.random() * canvas.width;
    }
    ctx.globalAlpha = 0.3 + st.o * 0.7;
    ctx.fillStyle = "#ffb3c6";
    ctx.beginPath();
    ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(draw);
}

draw();

/* ---------- Gallery modal ---------- */

const modal = document.getElementById("modal");
const modalImage = document.getElementById("modalImage");
const modalText = document.getElementById("modalText");

document.querySelectorAll(".photo").forEach((btn) => {
  btn.addEventListener("click", () => {
    const img = btn.querySelector("img");
    modalImage.src = img.src;
    modalImage.alt = img.alt;
    modalText.textContent = btn.dataset.text;
    modal.classList.add("show");
    document.body.style.overflow = "hidden";
  });
});

function closeModal() {
  modal.classList.remove("show");
  document.body.style.overflow = "";
}

document.getElementById("close").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

/* ---------- Question (No button runs away) ---------- */

const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const answer = document.getElementById("answer");

noBtn.addEventListener("mouseenter", moveNoBtn);
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  moveNoBtn();
}, { passive: false });

let answerShown = false;

function moveNoBtn() {
  const maxX = window.innerWidth - noBtn.offsetWidth - 20;
  const maxY = window.innerHeight - noBtn.offsetHeight - 20;
  const x = Math.max(10, Math.random() * maxX);
  const y = Math.max(10, Math.random() * maxY);
  noBtn.style.position = "fixed";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
  noBtn.style.zIndex = 99;
  if (!answerShown) {
    answerShown = true;
    answer.textContent = "Nice try... but 'No' is not an option 😌";
  }
}

yesBtn.addEventListener("click", () => {
  answer.textContent = "I knew it! ❤️ Ab hamesha smile karna, promise. 🥰";
  createHearts(14);
});

/* ---------- Gift reveal ---------- */

document.getElementById("gift").addEventListener("click", () => {
  document.getElementById("reveal").classList.add("show");
  createHearts(22);
});
