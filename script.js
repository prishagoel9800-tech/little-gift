// ============================================================
//   🎂 BIRTHDAY WEBSITE — script.js
//   Replace [Her Name] and placeholders as needed!
// ============================================================

// ===== CONFIG — EDIT THESE =====
const fariiii = "fariii";          // Change this!

const LETTERS = ["H", "A", "P", "P", "Y", "!"];

const LETTER_MESSAGES = [
  { letter: "H", text: "H is for the Hundred times you've made me mad but then also i have no other option then u 😂" },
  { letter: "A", text: "A is for Always being there, even when u text at 2am with absolutely unhinged problems ... which u never do but just telling u can 💀" },
  { letter: "P", text: "P is for the Pure bond we made unintentionally" },
  { letter: "P", text: "P is also for Please never change u side as i will not tolrate it 🫶" },
  { letter: "Y", text: "Y is for You — the best friend i never thought i would make one but absolutely blessed to choose u as one " },
  { letter: "!", text: "! Because one exclamation point is NOT enough for how much you deserve today ......... its ur birthdayyyyy motiiiiii 🎉" },
];

const MEMORIES = [
  { emoji: "📷", label: "Photo 1", src: "photo1.jpg", caption: "first clubbing together ... the day we danced are hearts out" },
  { emoji: "🌟", label: "Photo 2", src: "photo2.jpg", caption: "sarojini 💅 .... the all time fav place for hanging out fr" },
  { emoji: "🎭", label: "Photo 3", src: "photo3.jpg", caption: "the photo i feel make me realise u make me feel home near u" },
  { emoji: "🍕", label: "Photo 4", src: "photo4.jpg", caption: "haus khas 🤌 ... we made blasting memories there for sure" },
  { emoji: "🌈", label: "Photo 5", src: "photo5.jpg", caption: "okayyy ... library jaate the hum ki park decide kro" },
  { emoji: "✨", label: "Photo 6", src: "photo6.jpg", caption: "cutest moment i am not part but love the most." },
];

const FINAL_MESSAGE =
` the day I met you, I genuinely thought, “Nope… this girl is not someone I’d ever be friends with.” 😭 Like seriously, I had already decided you weren’t my type of person, not someone I’d want in my circle.

But then… slowly, things changed.

Day by day, you became my friend. And at some point — I don’t even know when or how — I started feeling like, “Yeah… she’s actually a good person.” 💛

And then it went deeper.

You became someone who gave me comfort… a kind of comfort I had only ever felt with my family. That shift? It wasn’t planned. It just… happened. And before I even realized it, you became my closest person.

I never really believed in “best friends.” I used to think everyone is just a friend — no categories, no labels. But you changed that for me without even trying. I didn’t say it out loud, but in my heart, you became my person. My closest friend. My safe space. 🫶

The things I can do for you… I can’t do for everyone. And that says everything.

From our crazy dances 💃, to those chaotic midnight sittings under the moon 🌙, to our weird cooking  🍳, the teamwork, the banter, the cute little exchanges, helping each other through everything — even the messy moments, the fights, the “we messed up” times…

Through all of it, this bond never felt breakable. (sometimes maybe but then realised ki nah it cannot happen)

And honestly? I can’t even imagine my life without uuuu.

Happy Birthday, bhaiiii  👑💖
My birthday girlllll.

I love you motttiiiii  .... my jaannn ..... love uuuuuuu 💕`;

const QUIZ = [
  {
    q: "am i a chai person or coffee person?",
    options: ["chai", "coffee", "both", "no one"],
    correct: 1,
    fun: "CORRECT! 'I'm literally dying' is always a headache btw 😂"
  },
  {
    q: "😤 How long do I take to reply to texts?",
    options: ["Instantly 🚀", "5 mins", "3-5 business days 💀", "What's a text?"],
    correct: 0,
    fun: "Accurate ... please learn from me"
  },
  {
    q: "what do u think u mean to me ?",
    options: ["no one ... just a random person", "just a friend", "my person , my girl , and the person i can absolutely do anything for", "have to establish "],
    correct: 2,
    fun: "ab wha batameezi karna mat ... but its 3 obviously"
  },
  {
    q: "only u can answer this one for sure",
    options: ["soft paties with momo ki chatni", "soft paties with green chatni", "crispy paties with momo ki chatni", "only paties with ketchup"],
    correct: 2,
    fun: "FULL SPIRAL. Every time. It's a gift honestly."
  },
  {
    q: "ye jo aap bhul gye the mere bhd per wo bhi hai option mai(what i eat out of these ?)",
    options: ["cakesssss", "oreo chocolate", "10 wale dairymilk", "pastries"],
    correct: 2,
    fun: "999. Correct. 🏆"
  },
];

const RANDOM_POPUPS = [
  "💾 Saving memories... 73%",
  "🧪 Fun detected! Processing...",
  "📡 Uploading chaos to cloud...",
  "🌸 Cuteness level: MAXIMUM",
  "🎯 Vibe check: PASSED ✅",
  "💕 Friendship.exe running...",
];

// ===== STATE =====
let pleadCount = 0;
let eggscracked = 0;
let currentLetterIndex = -1;
let quizIndex = 0;
let quizScore = 0;
let currentScreen = "screen-entry";
let popupTimer = null;

// ===== CURSOR =====
const cursorEl = document.getElementById("cursor-sparkle");
const sparkleEmojis = ["✨", "💕", "⭐", "🌸", "💫"];
let lastSparkle = 0;

document.addEventListener("mousemove", (e) => {
  cursorEl.style.left = e.clientX + "px";
  cursorEl.style.top = e.clientY + "px";
  cursorEl.textContent = "✨";

  const now = Date.now();
  if (now - lastSparkle > 80) {
    lastSparkle = now;
    createSparkleTrail(e.clientX, e.clientY);
  }
});

function createSparkleTrail(x, y) {
  const s = document.createElement("div");
  s.className = "sparkle-trail";
  s.textContent = sparkleEmojis[Math.floor(Math.random() * sparkleEmojis.length)];
  s.style.left = (x + Math.random() * 20 - 10) + "px";
  s.style.top = (y + Math.random() * 20 - 10) + "px";
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 800);
}

// ===== SCREEN TRANSITIONS =====
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  const el = document.getElementById(id);
  el.classList.add("active");
  currentScreen = id;
}

// ===== RANDOM POPUPS =====
function startRandomPopups() {
  if (popupTimer) clearInterval(popupTimer);
  popupTimer = setInterval(() => {
    showRandomPopup(RANDOM_POPUPS[Math.floor(Math.random() * RANDOM_POPUPS.length)]);
  }, 18000);
}
function showRandomPopup(text) {
  const popup = document.getElementById("random-popup");
  document.getElementById("random-popup-text").textContent = text;
  popup.classList.remove("hidden");
  setTimeout(() => popup.classList.add("hidden"), 4000);
}
function closeRandomPopup() {
  document.getElementById("random-popup").classList.add("hidden");
}

// ===== ACHIEVEMENT =====
function showAchievement(text) {
  const el = document.getElementById("achievement");
  document.getElementById("achievement-text").textContent = text;
  el.classList.remove("hidden");
  el.classList.add("show");
  setTimeout(() => {
    el.classList.remove("show");
    setTimeout(() => el.classList.add("hidden"), 400);
  }, 3500);
}

// ===== HEART BURST =====
document.addEventListener("click", (e) => {
  if (Math.random() > 0.6) return; // not every click
  const hearts = ["💕", "✨", "🌸", "💫", "⭐"];
  const h = document.createElement("div");
  h.className = "heart-burst";
  h.textContent = hearts[Math.floor(Math.random() * hearts.length)];
  h.style.left = e.clientX + "px";
  h.style.top = e.clientY + "px";
  document.body.appendChild(h);
  setTimeout(() => h.remove(), 1200);
});

// ============================================================
//   SCREEN 1: ENTRY
// ============================================================
function entryYes() {
  showAchievement("Said YES 🎉 Good choice bestie");
  setTimeout(() => startLoading(), 600);
}
function entryNo() {
  // Entry "No" goes to plead screen
  showScreen("screen-plead");
}

// ============================================================
//   SCREEN 1b: PLEAD
// ============================================================
function pleadNo() {
  pleadCount++;
  const text  = document.getElementById("plead-text");
  const okay  = document.getElementById("plead-okay");
  const noBtn = document.getElementById("plead-no");
  const emoji = document.getElementById("plead-emoji");
  const hint  = document.getElementById("plead-hint");

  // Grow text & okay button
  const growFactor = 1 + pleadCount * 0.15;
  text.style.fontSize = `${1.5 * growFactor}rem`;
  okay.style.fontSize = `${1 * growFactor}rem`;
  okay.style.padding  = `${0.75 * growFactor}rem ${2 * growFactor}rem`;

  // Shrink / move No button
  const shrinkFactor = Math.max(0.45, 1 - pleadCount * 0.08);
  noBtn.style.fontSize  = `${shrinkFactor}rem`;
  noBtn.style.padding   = "0.4rem 1rem";
  noBtn.style.opacity   = `${shrinkFactor + 0.1}`;
  // Drift the No button randomly
  const drift = pleadCount * 15;
  noBtn.style.transform = `translate(${randomBetween(-drift, drift)}px, ${randomBetween(-drift, drift)}px)`;

  // Emoji escalation
  const emojis = ["😭", "🥺", "😩", "😤", "🫠", "💀"];
  emoji.textContent = emojis[Math.min(pleadCount, emojis.length - 1)];

  // Hints
  const hints = [
    "You have a choice... for now 😈",
    "The Okay button is growing hehe 👀",
    "This could go on forever... just saying",
    "Your only escape is Okay 😇",
    "Okay is RIGHT THERE bestie 😭",
    "I will keep going. I have nothing to lose 💀",
  ];
  hint.textContent = hints[Math.min(pleadCount, hints.length - 1)];

  if (pleadCount >= 3) showRandomPopup("⚠️ No button shrinking... resistance futile");
}

function pleasedOkay() {
  showAchievement("Finally!! 😂 Let's gooo!");
  setTimeout(() => startLoading(), 600);
}

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

// ============================================================
//   SCREEN 2: LOADING
// ============================================================
const LOADING_STAGES = [
  "Collecting chaos... ",
  "Packaging cuteness... ",
  "Bribing the eggs... ",
  "Almost there... ",
  "Done!! 🎉 ",
];

function startLoading() {
  showScreen("screen-loading");
  const bar   = document.getElementById("fake-bar");
  const label = document.getElementById("loading-label");
  let pct = 0;
  let stageIdx = 0;

  const tick = setInterval(() => {
    pct += Math.random() * 12 + 3;
    if (pct > 100) pct = 100;
    bar.style.width = pct + "%";

    stageIdx = Math.floor((pct / 100) * LOADING_STAGES.length);
    stageIdx = Math.min(stageIdx, LOADING_STAGES.length - 1);
    label.textContent = LOADING_STAGES[stageIdx] + Math.floor(pct) + "%";

    if (pct >= 100) {
      clearInterval(tick);
      setTimeout(() => initEggGame(), 800);
    }
  }, 200);
}

// ============================================================
//   SCREEN 3: EGG GAME
// ============================================================
function initEggGame() {
  showScreen("screen-eggs");
  eggscracked = 0;
  currentLetterIndex = -1;
  document.getElementById("egg-counter").textContent = `0 / ${LETTERS.length} cracked`;
  document.getElementById("egg-continue").classList.add("hidden");

  const grid = document.getElementById("eggs-grid");
  grid.innerHTML = "";

  LETTERS.forEach((letter, i) => {
    const wrap = document.createElement("div");
    wrap.className = "egg-wrap";

    const egg = document.createElement("div");
    egg.className = "egg";
    egg.textContent = "🥚";
    egg.onclick = () => crackEgg(i, egg, chick);

    const chick = document.createElement("div");
    chick.className = "chick";
    chick.innerHTML = `<span>🐣</span><div class="chick-letter">${letter}</div>`;
    chick.onclick = () => openLetter(i);

    wrap.appendChild(egg);
    wrap.appendChild(chick);
    grid.appendChild(wrap);
  });

  startRandomPopups();
}

function crackEgg(index, eggEl, chickEl) {
  eggEl.classList.add("cracked");
  setTimeout(() => {
    eggEl.style.display = "none";
    chickEl.classList.add("visible");
    eggscracked++;
    document.getElementById("egg-counter").textContent = `${eggscracked} / ${LETTERS.length} cracked`;

    if (eggscracked === 1) showAchievement("First crack! 🥚 Keep going!");
    if (eggscracked === LETTERS.length) {
      showAchievement("All eggs cracked! 🐣🏆");
      document.getElementById("egg-continue").classList.remove("hidden");
    }
  }, 400);
}

function openLetter(index) {
  currentLetterIndex = index;
  const data = LETTER_MESSAGES[index];
  document.getElementById("letter-content").textContent = data.text;
  document.getElementById("letter-modal").classList.remove("hidden");
}

function closeLetter() {
  document.getElementById("letter-modal").classList.add("hidden");
}

// ============================================================
//   SCREEN 4: FRIENDSHIP DETECTION QUIZ
// ============================================================
function goToGame() {
  quizIndex = 0;
  quizScore = 0;
  showScreen("screen-game");
  renderQuestion();
}

function renderQuestion() {
  const container = document.getElementById("quiz-container");
  if (quizIndex >= QUIZ.length) {
    showResult();
    return;
  }
  const q = QUIZ[quizIndex];
  container.innerHTML = `
    <div class="quiz-progress">Question ${quizIndex + 1} of ${QUIZ.length}</div>
    <div class="quiz-question">${q.q}</div>
    <div class="quiz-options">
      ${q.options.map((opt, i) => `
        <button class="quiz-option" onclick="answerQuiz(${i}, this)">${opt}</button>
      `).join("")}
    </div>
  `;
}

function answerQuiz(selectedIdx, btn) {
  const q = QUIZ[quizIndex];
  const allBtns = document.querySelectorAll(".quiz-option");
  allBtns.forEach(b => b.style.pointerEvents = "none");

  if (selectedIdx === q.correct) {
    btn.classList.add("correct");
    quizScore++;
    showRandomPopup("✅ " + q.fun);
  } else {
    btn.classList.add("wrong");
    allBtns[q.correct].classList.add("correct");
    showRandomPopup("❌ Close! " + q.fun);
  }

  setTimeout(() => {
    quizIndex++;
    renderQuestion();
  }, 1400);
}

// ============================================================
//   SCREEN 5: RESULT
// ============================================================
function showResult() {
  showScreen("screen-result");
  const passed = quizScore >= 3; // 3+ out of 5 = approved
  const card = document.getElementById("result-card");

  if (passed) {
    card.innerHTML = `
      <span class="result-emoji">🏆</span>
      <h2>U ARE APPROVED TO BE MY BEST FRIEND!!!</h2>
      <p>You scored ${quizScore}/${QUIZ.length}. That's genuinely impressive for someone as chaotic as you. Officially verified: BEST FRIEND STATUS GRANTED 💕</p>
      <p style="font-size:2rem; margin:1rem 0">🎉 LETS GOO 🎉</p>
      <button class="btn btn-yes" onclick="goToMeter()">Continue 🚀</button>
    `;
    showAchievement("BEST FRIEND APPROVED 🏆✅");
  } else {
    card.innerHTML = `
      <span class="result-emoji">😬</span>
      <h2>Hmm... Almost there!</h2>
      <p>You scored ${quizScore}/${QUIZ.length}. You clearly still know me though, so... approved anyway. Because I'm nice like that 😇</p>
      <p style="font-size:2rem; margin:1rem 0">🎉 U ARE MY BESTIE LETS GOO 🎉</p>
      <button class="btn btn-yes" onclick="goToMeter()">Continue 🚀</button>
    `;
    showAchievement("Approved anyway 💕 (I'm generous)");
  }
}

// ============================================================
//   SCREEN 6: FRIENDSHIP METER
// ============================================================
function goToMeter() {
  showScreen("screen-meter");
  document.getElementById("meter-label").textContent = "Calculating... 🤔";
  document.getElementById("meter-score").classList.add("hidden");
  document.getElementById("meter-continue").classList.add("hidden");

  setTimeout(() => {
    document.getElementById("meter-fill").style.width = "100%";
    document.getElementById("meter-label").textContent = "OVERFLOW ERROR: TOO MUCH FRIENDSHIP 💥";
  }, 500);

  setTimeout(() => {
    document.getElementById("meter-score").classList.remove("hidden");
    document.getElementById("meter-continue").classList.remove("hidden");
    showAchievement("Friendship Level: 100/100 💥 IMPOSSIBLE");
  }, 2800);
}

function goToMemories() {
  showScreen("screen-memories");
  initMemories();
}

// ============================================================
//   SCREEN 7: MEMORIES
// ============================================================
function initMemories() {
  const grid = document.getElementById("memories-grid");
  grid.innerHTML = "";
  MEMORIES.forEach((mem, i) => {
    const btn = document.createElement("button");
    btn.className = "memory-btn";
    btn.innerHTML = `<span>${mem.emoji}</span>${mem.label}`;
    btn.onclick = () => openMemory(i);
    grid.appendChild(btn);
  });
}

function openMemory(i) {
  const mem = MEMORIES[i];
  document.getElementById("modal-img").src = mem.src;
  document.getElementById("modal-caption").textContent = mem.caption;
  document.getElementById("photo-modal").classList.remove("hidden");
}
function closePhotoModal() {
  document.getElementById("photo-modal").classList.add("hidden");
}

// ============================================================
//   SCREEN 8: VIDEO
// ============================================================
function goToVideo() {
  showScreen("screen-video");
}
function playVideo() {
  document.querySelector(".video-thumb").classList.add("hidden");
  const vid = document.getElementById("our-video");
  vid.classList.remove("hidden");
  vid.play();
}

// ============================================================
//   SCREEN 9: FRIENDSHIP MOMENT
// ============================================================
function goToFriendshipMoment() {
  showScreen("screen-friendship");
}
function revealFriendPhoto() {
  document.getElementById("camera-icon").style.animation = "none";
  document.getElementById("camera-icon").style.transform = "scale(1.3) rotate(-10deg)";
  document.getElementById("camera-icon").textContent = "📸✨";

  setTimeout(() => {
    document.getElementById("friend-photo-wrap").classList.remove("hidden");
    document.getElementById("friend-continue").classList.remove("hidden");
    showAchievement("The Special Moment 🥹💕");
  }, 500);
}

// ============================================================
//   SCREEN 10: FINAL MESSAGE
// ============================================================
function goToFinal() {
  showScreen("screen-final");
  setTimeout(() => typewriterEffect(FINAL_MESSAGE), 500);
}

function typewriterEffect(text) {
  const el = document.getElementById("typewriter-text");
  el.textContent = "";
  let i = 0;
  const interval = setInterval(() => {
    el.textContent += text[i];
    i++;
    if (i >= text.length) {
      clearInterval(interval);
      setTimeout(() => {
        document.getElementById("final-footer").classList.remove("hidden");
        showAchievement("🎂 You made it to the end! 🎉");
      }, 500);
    }
  }, 28);
}

// ============================================================
//   RESTART
// ============================================================
function restartAll() {
  pleadCount = 0;
  eggscracked = 0;
  quizIndex = 0;
  quizScore = 0;

  // Reset plead screen styles
  document.getElementById("plead-text").style.fontSize = "";
  document.getElementById("plead-okay").style.fontSize = "";
  document.getElementById("plead-okay").style.padding = "";
  document.getElementById("plead-no").style.fontSize = "";
  document.getElementById("plead-no").style.opacity = "";
  document.getElementById("plead-no").style.transform = "";
  document.getElementById("plead-emoji").textContent = "😭";
  document.getElementById("plead-hint").textContent = "You have a choice... for now 😈";

  // Reset meter
  document.getElementById("meter-fill").style.width = "0%";

  // Reset final footer
  document.getElementById("final-footer").classList.add("hidden");
  document.getElementById("typewriter-text").textContent = "";

  // Reset video
  const vid = document.getElementById("our-video");
  vid.pause();
  vid.currentTime = 0;
  vid.classList.add("hidden");
  document.querySelector(".video-thumb").classList.remove("hidden");

  // Reset friendship moment
  document.getElementById("friend-photo-wrap").classList.add("hidden");
  document.getElementById("friend-continue").classList.add("hidden");
  document.getElementById("camera-icon").style.animation = "";
  document.getElementById("camera-icon").style.transform = "";
  document.getElementById("camera-icon").textContent = "📸";

  if (popupTimer) clearInterval(popupTimer);

  showScreen("screen-entry");
}

// ============================================================
//   INIT
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  // First random popup after a delay
  setTimeout(() => showRandomPopup("🎉 Something fun awaits..."), 3000);
});
