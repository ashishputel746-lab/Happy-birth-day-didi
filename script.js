const surprisePage = document.getElementById("surprisePage");
const effectsLayer = document.getElementById("effectsLayer");
const birthdayMusic = document.getElementById("birthdayMusic");
const musicLabel = document.getElementById("musicLabel");
const musicIcon = document.getElementById("musicIcon");

let musicPlaying = false;
let cakeCelebrated = false;

// Toggle Background Music
function toggleMusic() {
  if (!musicPlaying) {
    birthdayMusic.play().then(() => {
      musicPlaying = true;
      musicLabel.textContent = "Music on";
      musicIcon.textContent = "🎶";
    }).catch(() => {
      playHappyBirthdayTune();
    });
  } else {
    birthdayMusic.pause();
    musicPlaying = false;
    musicLabel.textContent = "Music off";
    musicIcon.textContent = "♫";
  }
}

// Built-in Happy Birthday Melody (Works even without external mp3)
function playHappyBirthdayTune() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const notes = [
      { f: 261.63, d: 0.3 }, { f: 261.63, d: 0.3 }, { f: 293.66, d: 0.6 }, { f: 261.63, d: 0.6 }, { f: 349.23, d: 0.6 }, { f: 329.63, d: 1.0 },
      { f: 261.63, d: 0.3 }, { f: 261.63, d: 0.3 }, { f: 293.66, d: 0.6 }, { f: 261.63, d: 0.6 }, { f: 392.00, d: 0.6 }, { f: 349.23, d: 1.0 },
      { f: 261.63, d: 0.3 }, { f: 261.63, d: 0.3 }, { f: 523.25, d: 0.6 }, { f: 440.00, d: 0.6 }, { f: 349.23, d: 0.6 }, { f: 329.63, d: 0.6 }, { f: 293.66, d: 0.9 },
      { f: 466.16, d: 0.3 }, { f: 466.16, d: 0.3 }, { f: 440.00, d: 0.6 }, { f: 349.23, d: 0.6 }, { f: 392.00, d: 0.6 }, { f: 349.23, d: 1.1 }
    ];
    let time = ctx.currentTime + 0.05;
    notes.forEach(n => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(n.f, time);
      gain.gain.setValueAtTime(0.18, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + n.d);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(time);
      osc.stop(time + n.d);
      time += n.d * 0.85;
    });
  } catch (e) {}
}

// Step 1: Heart Screen (Password removed)
function showHeart() {
  if (!musicPlaying) {
    birthdayMusic.play().then(() => {
      musicPlaying = true;
      musicLabel.textContent = "Music on";
      musicIcon.textContent = "🎶";
    }).catch(() => {});
  }

  surprisePage.innerHTML = `
    <section class="heart-screen">
      <div class="eyebrow">ONE MORE STEP, DIDI</div>
      <h1>Tap the heart to unlock<br><em>your special day</em></h1>
      <div class="heart-button" onclick="openCurtains()">
        <span>OPEN</span>
      </div>
      <p class="tap-hint">MADE WITH LOVE FOR YOU</p>
    </section>
  `;
}

// Step 2: Curtain Reveal
function openCurtains() {
  surprisePage.innerHTML = `
    <div class="curtain-screen">
      <div class="behind-curtain">
        <div class="ghost">✨🎂✨</div>
        <h1>Get Ready Didi...</h1>
      </div>
      <div class="curtain left-curtain open-left"></div>
      <div class="curtain right-curtain open-right"></div>
    </div>
  `;
  setTimeout(showCakeScreen, 1900);
}

// Step 3: Falling Cake Pieces + Big Cake
function showCakeScreen() {
  cakeCelebrated = false;
  spawnFlowers(18);

  surprisePage.innerHTML = `
    <section class="content">
      <div class="eyebrow">CELEBRATING YOU</div>
      <h1 class="birthday-title">Happy Birthday<br><em>Dearest Didi!</em></h1>
      <p>Watch your cake come together! Tap the cake or the button below to celebrate.</p>

      <div class="cake-area">
        <div class="cake" onclick="triggerCakeCelebration()">
          <div class="candles">
            <div class="candle"><div class="flame"></div></div>
            <div class="candle"><div class="flame"></div></div>
            <div class="candle"><div class="flame"></div></div>
            <div class="candle"><div class="flame"></div></div>
          </div>
          <div class="cake-top"></div>
          <div class="cake-middle"></div>
          <div class="cake-bottom"></div>
        </div>
      </div>

      <button class="primary-btn" onclick="triggerCakeCelebration()">Celebrate & Continue ✨</button>
    </section>
  `;
}

// Trigger Balloons spelling HAPPY BIRTHDAY DIDI + Tune + Auto Next after 3s
function triggerCakeCelebration() {
  if (cakeCelebrated) return;
  cakeCelebrated = true;

  playHappyBirthdayTune();
  spawnFlowers(30);

  const words = ["HAPPY", "BIRTHDAY", "DIDI"];
  const colors = [
    "radial-gradient(circle at 30% 30%, #ff8fb8, #c93b76)",
    "radial-gradient(circle at 30% 30%, #ffd584, #c98a2c)",
    "radial-gradient(circle at 30% 30%, #a594ff, #5843bd)",
    "radial-gradient(circle at 30% 30%, #7be3d1, #279683)",
    "radial-gradient(circle at 30% 30%, #ffa07a, #cc4e29)"
  ];

  let delay = 0;
  let colorIdx = 0;
  const bannerHTML = words.map(word => {
    const letters = word.split("").map(char => {
      const bg = colors[colorIdx % colors.length];
      colorIdx++;
      delay += 0.06;
      return `<div class="letter-balloon" style="background:${bg};animation-delay:${delay}s">${char}</div>`;
    }).join("");
    return `<div class="hb-word">${letters}</div>`;
  }).join("");

  const overlay = document.createElement("div");
  overlay.className = "hb-banner-overlay";
  overlay.innerHTML = bannerHTML;
  document.body.appendChild(overlay);

  // Move to next section after ~3 seconds
  setTimeout(() => {
    overlay.remove();
    showBalloonsScreen();
  }, 3200);
}

// Step 4: Bigger Balloons to Pop (Updated for Didi)
function showBalloonsScreen() {
  const wishes = [
    "You are not just my Didi, you are my best friend and my biggest support system! 💖",
    "May your smile always shine brighter than all the stars in the sky, Didi! ✨",
    "Thank you for always guiding me, scolding me with love, and caring for me endlessly! 🌸",
    "Wishing you boundless happiness, good health, and every dream come true this year! 👑",
    "Life is so much sweeter and safer just because I have a Didi like you! 🎀"
  ];

  const balloonEmojis = ["🎈", "🩷", "🎈", "💜", "🎈"];

  surprisePage.innerHTML = `
    <section class="content">
      <div class="eyebrow">WISHES FOR MY FAVOURITE</div>
      <h1>Pop All the<br><em>Balloons, Didi!</em></h1>
      <p>Tap each big balloon to reveal a special wish just for you.</p>

      <div class="balloons-container">
        ${wishes.map((wish, i) => `
          <div class="balloon" onclick="popBalloon(this)">
            <span>${balloonEmojis[i]}</span>
            <div class="wish-message">${wish}</div>
          </div>
        `).join("")}
      </div>

      <button class="primary-btn wishes-continue" id="wishesContinue" onclick="showScratchScreen()">
        Next Surprise →
      </button>
    </section>
  `;
}

let poppedCount = 0;
function popBalloon(el) {
  if (el.classList.contains("popped")) return;
  el.classList.add("popped");
  poppedCount++;
  spawnFlowers(6);
  if (poppedCount >= 5) {
    document.getElementById("wishesContinue").classList.add("show-button");
  }
}

// Step 5: Scratch Card ("HAPPY BIRTHDAY MY FAVOURITE DIDI")
function showScratchScreen() {
  poppedCount = 0;
  surprisePage.innerHTML = `
    <section class="content">
      <div class="eyebrow">SECRET MESSAGE</div>
      <h1>Scratch to<br><em>Reveal</em></h1>
      <p>Rub the golden card below with your finger or cursor, Didi!</p>

      <div class="scratch-container">
        <div class="secret-message">HAPPY BIRTHDAY<br>MY FAVOURITE DIDI 💖✨</div>
        <canvas id="scratchCanvas"></canvas>
      </div>

      <button class="primary-btn scratch-continue" id="scratchContinue" onclick="showEnvelopeScreen()">
        Open Your Letter 💌
      </button>
    </section>
  `;
  initScratchCard();
}

function initScratchCard() {
  const canvas = document.getElementById("scratchCanvas");
  const ctx = canvas.getContext("2d");
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;

  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, "#e8c58c");
  grad.addColorStop(0.5, "#f5c6d7");
  grad.addColorStop(1, "#d6a66a");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#2b162d";
  ctx.font = "bold 18px 'DM Sans', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("✨ SCRATCH HERE DIDI ✨", canvas.width / 2, canvas.height / 2 + 6);

  let isDrawing = false;
  let revealed = false;

  function scratch(x, y) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();

    if (!revealed) {
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let transparent = 0;
      for (let i = 3; i < pixels.length; i += 4) {
        if (pixels[i] === 0) transparent++;
      }
      if (transparent / (pixels.length / 4) > 0.42) {
        revealed = true;
        document.getElementById("scratchContinue").classList.add("show-scratch-button");
        spawnFlowers(15);
      }
    }
  }

  function getPos(e) {
    const r = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - r.left, y: clientY - r.top };
  }

  canvas.addEventListener("mousedown", (e) => { isDrawing = true; const p = getPos(e); scratch(p.x, p.y); });
  canvas.addEventListener("mousemove", (e) => { if (!isDrawing) return; const p = getPos(e); scratch(p.x, p.y); });
  window.addEventListener("mouseup", () => { isDrawing = false; });

  canvas.addEventListener("touchstart", (e) => { isDrawing = true; const p = getPos(e); scratch(p.x, p.y); }, { passive: true });
  canvas.addEventListener("touchmove", (e) => { if (!isDrawing) return; const p = getPos(e); scratch(p.x, p.y); }, { passive: true });
  window.addEventListener("touchend", () => { isDrawing = false; });
}

// Step 6: Envelope & Final Letter for Didi
function showEnvelopeScreen() {
  surprisePage.innerHTML = `
    <section class="content letter-screen">
      <div class="eyebrow">FROM THE HEART</div>
      <h1>A Letter For<br><em>You, Didi</em></h1>
      <p>Tap the envelope to open your birthday letter.</p>

      <div class="envelope-area" id="envelopeArea" onclick="openLetter()">
        <div class="envelope">
          <div class="envelope-flap"></div>
          <div class="heart-seal">❤️</div>
          <div class="letter-paper"></div>
        </div>
      </div>
    </section>
  `;
}

function openLetter() {
  const env = document.getElementById("envelopeArea");
  env.classList.add("envelope-open");
  spawnFlowers(22);

  setTimeout(() => {
    surprisePage.innerHTML = `
      <section class="letter-screen">
        <div class="full-letter-paper">Dearest Didi,

Happy Birthday to the most wonderful person in my life! 🌸

Having you as my Didi is the greatest blessing I could ever ask for. From always standing by my side to understanding me even when I don't say a word, you make everything in life feel warmer, happier, and brighter.

On your special day, I pray that God fills your life with endless joy, good health, peace, and every bit of success your kind heart deserves. Keep smiling just the way you always do!

Happy Birthday once again, my favourite Didi! 💖🎂

With lots of love,
Forever Yours ❤️</div>
        <button class="secondary-btn" onclick="location.reload()">Replay Surprise ↻</button>
      </section>
    `;
  }, 1100);
}

// Falling Petals / Sparkles Effect
function spawnFlowers(count = 12) {
  const items = ["🌸", "✨", "💖", "🌷", "🎉"];
  for (let i = 0; i < count; i++) {
    const el = document.createElement("div");
    el.className = "flower";
    el.textContent = items[Math.floor(Math.random() * items.length)];
    el.style.left = Math.random() * 100 + "vw";
    el.style.fontSize = (16 + Math.random() * 16) + "px";
    el.style.animationDuration = (3 + Math.random() * 3) + "s";
    effectsLayer.appendChild(el);
    setTimeout(() => el.remove(), 6000);
  }
}