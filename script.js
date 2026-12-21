
// ========================================
// KARTHIII'S BIRTHDAY SURPRISE WEBSITE 💗
// ========================================


// ----------------------------------------
// 1. PASSWORD PROTECTION
// ----------------------------------------

const birthdayPassword = "22.12.2008";
const unlockKey = "karthiiiBirthdayUnlocked";

function unlockWebsite(event) {

  event.preventDefault();

  const input = document.getElementById("password-input");
  const error = document.getElementById("password-error");

  if (input.value === birthdayPassword) {

    localStorage.setItem(unlockKey, "true");

    if (error) error.style.display = "none";

    showWebsite();

  } else {

    if (error) error.style.display = "block";

    input.value = "";
    input.focus();

  }

}


function showWebsite() {

  const passwordScreen = document.getElementById("password-screen");
  const siteContent = document.getElementById("site-content");

  if (passwordScreen) {
    passwordScreen.style.display = "none";
  }

  if (siteContent) {
    siteContent.hidden = false;
  }

}


// Check password status whenever a page loads

const isUnlocked = localStorage.getItem(unlockKey) === "true";

const isHomePage =
  window.location.pathname.endsWith("/") ||
  window.location.pathname.endsWith("/index.html") ||
  window.location.pathname === "index.html";

if (isUnlocked) {

  showWebsite();

} else if (!isHomePage) {

  window.location.replace("index.html");

}


// ----------------------------------------
// 2. ANIMATED STARS
// ----------------------------------------

const starBox = document.getElementById("stars");

if (starBox) {

  for (let i = 0; i < 95; i++) {

    const star = document.createElement("i");

    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    star.style.opacity = Math.random() * 0.7 + 0.15;

    starBox.appendChild(star);

  }

}


// ----------------------------------------
// 3. CONFETTI CELEBRATION
// ----------------------------------------

function celebrate() {

  const box = document.getElementById("confetti");

  if (!box) return;

  const colors = [
    "#ffb7d5",
    "#d6baff",
    "#ffe2a6",
    "#ffffff",
    "#a9e5ff"
  ];

  for (let i = 0; i < 100; i++) {

    const piece = document.createElement("i");

    piece.className = "piece";
    piece.style.left = Math.random() * 100 + "%";

    piece.style.background =
      colors[Math.floor(Math.random() * colors.length)];

    piece.style.animationDelay = Math.random() * 0.8 + "s";

    box.appendChild(piece);

    setTimeout(() => piece.remove(), 4300);

  }

}


// ----------------------------------------
// 4. OPEN THE BIRTHDAY GIFT
// ----------------------------------------

const gift = document.getElementById("gift");

if (gift) {

  function openGift() {

    if (gift.classList.contains("open")) return;

    gift.classList.add("open");

    const hint = document.getElementById("hint");
    const reveal = document.getElementById("reveal");

    if (hint) {
      hint.textContent = "A little happiness, just for you…";
    }

    if (reveal) {

      setTimeout(() => {
        reveal.classList.add("show");
      }, 450);

    }

    celebrate();

  }

  gift.addEventListener("click", openGift);

  gift.addEventListener("keydown", event => {

    if (event.key === "Enter" || event.key === " ") {

      event.preventDefault();
      openGift();

    }

  });

}


// ----------------------------------------
// 5. BIRTHDAY CAKE CELEBRATION
// ----------------------------------------

let blown = false;

function blow() {

  if (blown) return;

  blown = true;

  const cake = document.getElementById("cake");
  const note = document.getElementById("cakeNote");

  if (cake) {
    cake.textContent = "🍰";
  }

  if (note) {
    note.textContent = "Wish made! May it come true. ✨";
  }

  celebrate();

}


// Keyboard support for birthday cake

const cake = document.getElementById("cake");

if (cake) {

  cake.addEventListener("keydown", event => {

    if (event.key === "Enter" || event.key === " ") {

      event.preventDefault();
      blow();

    }

  });

}


// ========================================
// END OF BIRTHDAY WEBSITE 💗
// ========================================