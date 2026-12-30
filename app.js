/* =====================================================================
   Confession Website State Machine — Bugcat Capoo Edition
   Complete Flow:
     1. loading   -> "กำลังเตรียมอะไรบางอย่างให้เธออยู่เลยนะ" (auto 0->100%)
     2. intro     -> "มีเรื่องสำคัญอยากจะถาม..." + button "แตะเพื่อไปต่อ"
     3. scan      -> "ก่อนจะฟังคำถามสำคัญ ขอสแกนความจริงใจหน่อยนะ"
                     Fingerprint pad with up/down beam + 1->100% status
     4. ask       -> "เป็นแฟนกับเค้าได้มั้ย"
                     "เค้าจะไม่ทำให้เธอเสียใจแน่นอนน เค้ารออยู่นะ"
                     - Click "ไม่เป็น" 1..3: "เป็น" grows bigger every click
                     - Click "ไม่เป็น" 4..6: "ไม่เป็น" dodges away 3 more times
                       while "เป็น" continues to grow bigger
                     - Click "ไม่เป็น" 7:    -> "ไม่เป็นจริงๆหรอ" (really_no)
     5. really_no -> Click "ไม่เป็น" -> "ทำไมละ" (why)
     6. why       -> Click "ไม่เป็น" -> "เค้าจะมีแค่เธอคนเดียวเลย" (only_you)
     7. only_you  -> "เป็น" is big, prominent & glowing; "ไม่เป็น" shyly hides
     * Clicking "เป็น" from ANY choice screen -> "บอกรัก" (love)
   ===================================================================== */

const SCREENS = {
  loading: {
    step: -1,
    badge: "โปรดรอสักครู่นะ",
    title: "กำลังเตรียมอะไรบางอย่างให้เธออยู่เลยนะ",
    subtitle: "รอแป๊บเดียวน้า เค้าตั้งใจเตรียมไว้ให้เธอโดยเฉพาะเลย",
    gif: "assets/shy.gif",
    alt: "บัคแคตคาปูกำลังเตรียมเซอร์ไพรส์",
    mood: "loading",
  },
  intro: {
    step: -1,
    badge: "ข้อความเล็กๆ ก่อนเข้าเรื่อง",
    title: "มีเรื่องสำคัญอยากจะถาม...",
    subtitle: "ตั้งแต่มีเธอเค้ามีความสุขขึ้นในทุกๆ วันเลย เลยอยากถามเธอว่า...",
    gif: "assets/heart2.gif",
    alt: "บัคแคตคาปูกับหัวใจน่ารัก",
    mood: "intro",
  },
  scan: {
    step: -1,
    badge: "ระบบตรวจจับความจริงใจ",
    title: "ก่อนจะฟังคำถามสำคัญ",
    subtitle: "ขอสแกนความจริงใจหน่อยนะ",
    gif: "assets/shy.gif",
    alt: "บัคแคตคาปูลุ้นรอผลสแกน",
    mood: "scan",
  },
  ask: {
    step: 0,
    badge: "คำถามสำคัญที่สุด",
    title: "เป็นแฟนกับเค้าได้มั้ย",
    subtitle: "เค้าจะไม่ทำให้เธอเสียใจแน่นอนน\nเค้ารออยู่นะ",
    gif: "assets/heart2.gif",
    alt: "บัคแคตคาปูกอดกับกระต่ายน้อยพร้อมหัวใจ",
    yesText: "เป็น",
    noText: "ไม่เป็น",
    yesPadY: 14,
    yesPadX: 38,
    yesFont: 1.18,
    noScale: 1,
    glow: false,
    mood: "normal",
  },
  really_no: {
    step: 1,
    badge: "ขอถามอีกทีนะ",
    title: "ไม่เป็นจริงๆหรอ",
    subtitle: "เค้าตั้งใจทำเว็บนี้ให้เธอเลยนะ ลองคิดดูอีกทีได้มั้ย...",
    gif: "assets/cry.gif",
    alt: "บัคแคตคาปูทำหน้าเศร้าอยากร้องไห้",
    yesText: "เป็น",
    noText: "ไม่เป็น",
    yesPadY: 16,
    yesPadX: 46,
    yesFont: 1.28,
    noScale: 0.94,
    glow: true,
    mood: "sad",
  },
  why: {
    step: 2,
    badge: "งอแงนิดนึงแล้วนะ",
    title: "ทำไมละ",
    subtitle: "เค้าทำอะไรไม่ดีตรงไหนหรือเปล่า บอกเค้าได้นะ... แต่เป็นแฟนกันก่อนก็ได้",
    gif: "assets/cry2.gif",
    alt: "บัคแคตคาปูร้องไห้ฟุบกับพื้น",
    yesText: "เป็น",
    noText: "ไม่เป็น",
    yesPadY: 18,
    yesPadX: 52,
    yesFont: 1.36,
    noScale: 0.88,
    glow: true,
    mood: "sad",
  },
  only_you: {
    step: 3,
    badge: "สัญญาจากใจจริง",
    title: "เค้าจะมีแค่เธอคนเดียวเลย",
    subtitle: "ไม่ว่าจะวันไหน เค้าก็อยากมีแค่เธออยู่ข้างๆ คนเดียวนะ",
    gif: "assets/missed.gif",
    alt: "บัคแคตคาปูกอดอ้อนด้วยความคิดถึง",
    yesText: "เป็น",
    noText: "ไม่เป็น",
    yesPadY: 18,
    yesPadX: 54,
    yesFont: 1.44,
    noScale: 0.84,
    glow: true,
    heroYes: true,
    hideNo: true,
    mood: "only_you",
  },
  love: {
    step: -1,
    badge: "เย้! ได้เป็นแฟนกันแล้ว",
    title: "เค้ารักเธอนะ!",
    subtitle: "ขอบคุณที่ตกลงเป็นแฟนกับเค้านะ เค้ามีแค่เธอคนเดียวในใจเลย",
    gif: "assets/heart1.gif",
    alt: "บัคแคตคาปูดีใจและบอกรัก I LOVE YOU",
    mood: "love",
  },
};

const DODGE_GIF = "assets/shy.gif";
const RING_CIRCUMFERENCE = 370.7;

// Progressive size tiers for "เป็น" on the ask screen (press 0..6)
const ASK_YES_TIERS = [
  { padY: 14, padX: 38, font: 1.18, noScale: 1.0, glow: false },
  { padY: 16, padX: 44, font: 1.28, noScale: 0.96, glow: false },
  { padY: 18, padX: 52, font: 1.38, noScale: 0.92, glow: true },
  { padY: 20, padX: 60, font: 1.48, noScale: 0.88, glow: true },
  { padY: 21, padX: 64, font: 1.54, noScale: 0.85, glow: true },
  { padY: 22, padX: 68, font: 1.6, noScale: 0.82, glow: true },
  { padY: 24, padX: 72, font: 1.66, noScale: 0.78, glow: true },
];

// DOM references
const card = document.getElementById("card");
const badgeText = document.getElementById("badgeText");
const capooGif = document.getElementById("capooGif");
const titleEl = document.getElementById("title");
const subtitleEl = document.getElementById("subtitle");
const loadingBox = document.getElementById("loadingBox");
const loadingBar = document.getElementById("loadingBar");
const loadingFill = document.getElementById("loadingFill");
const loadingMeta = document.getElementById("loadingMeta");
const introBox = document.getElementById("introBox");
const nextBtn = document.getElementById("nextBtn");
const scanBox = document.getElementById("scanBox");
const scanBtn = document.getElementById("scanBtn");
const scanRingProgress = document.getElementById("scanRingProgress");
const scanDoneBadge = document.getElementById("scanDoneBadge");
const scanPercent = document.getElementById("scanPercent");
const scanStatus = document.getElementById("scanStatus");
const scanBarFill = document.getElementById("scanBarFill");
const hintBubble = document.getElementById("hintBubble");
const actionsEl = document.getElementById("actions");
const yesBtn = document.getElementById("yesBtn");
const yesText = document.getElementById("yesText");
const noBtn = document.getElementById("noBtn");
const noText = document.getElementById("noText");
const loveExtras = document.getElementById("loveExtras");
const kissBtn = document.getElementById("kissBtn");
const heartCounter = document.getElementById("heartCounter");
const replayBtn = document.getElementById("replayBtn");
const resetBtn = document.getElementById("resetBtn");
const soundBtn = document.getElementById("soundBtn");
const soundOnIcon = soundBtn.querySelector(".icon-sound-on");
const soundOffIcon = soundBtn.querySelector(".icon-sound-off");
const dotsEl = document.getElementById("dots");
const dotItems = Array.from(dotsEl.querySelectorAll(".dot"));
const floatingHearts = document.getElementById("floatingHearts");
const moodParticles = document.getElementById("moodParticles");
const moodSticker = document.getElementById("moodSticker");
const promisePillsEl = document.getElementById("promisePills");
const promiseButtons = Array.from(promisePillsEl.querySelectorAll(".promise-pill"));
const confettiCanvas = document.getElementById("confettiCanvas");

// State
let currentScreen = "loading";
let askNoClicks = 0;        // 1..3 grow, 4..6 dodge 3 more times, 7 -> really_no
let lastDodgeIndex = -1;
let hideClickCount = 0;
let heartCount = 1;
let soundEnabled = true;
let isTransitioning = false;
let isScanning = false;
let scanCompleted = false;
let loadingTimer = null;
let loadingAdvanceTimer = null;
let scanInterval = null;
let scanAdvanceTimer = null;
let transitionTimer = null;
let moodParticleTimer = null;
let confettiRaf = null;
let confettiParticles = [];

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Preload all GIFs so transitions feel instantaneous
Object.values(SCREENS).forEach((s) => {
  const img = new Image();
  img.src = s.gif;
});
{
  const dodgeImg = new Image();
  dodgeImg.src = DODGE_GIF;
}

/* ---------------- Soft Web Audio Music-Box Chimes ---------------- */
let audioCtx = null;

function getAudioCtx() {
  if (!soundEnabled) return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, delay = 0, duration = 0.22, gainPeak = 0.08, type = "sine") {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function playNextSound() {
  playTone(523.25, 0, 0.14, 0.06, "triangle");
  playTone(659.25, 0.06, 0.18, 0.06, "triangle");
}

function playScanTick(pct) {
  const freq = 420 + (pct / 100) * 320;
  playTone(freq, 0, 0.06, 0.025, "sine");
}

function playScanDoneSound() {
  playTone(587.33, 0, 0.14, 0.065, "triangle");
  playTone(783.99, 0.07, 0.18, 0.065, "triangle");
  playTone(1046.5, 0.15, 0.34, 0.07, "triangle");
}

function playDodgeSound() {
  playTone(440, 0, 0.12, 0.07, "triangle");
  playTone(587.33, 0.06, 0.14, 0.07, "triangle");
}

function playSadSound() {
  playTone(392, 0, 0.18, 0.055, "sine");
  playTone(329.63, 0.12, 0.26, 0.05, "sine");
}

function playHopefulSound() {
  playTone(440, 0, 0.18, 0.05, "triangle");
  playTone(554.37, 0.09, 0.2, 0.055, "triangle");
  playTone(659.25, 0.18, 0.34, 0.06, "triangle");
}

function playHeartSound() {
  playTone(659.25, 0, 0.16, 0.065, "sine");
  playTone(783.99, 0.06, 0.22, 0.06, "sine");
}

function playLoveFanfare() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5];
  notes.forEach((n, i) => {
    playTone(n, i * 0.085, i === notes.length - 1 ? 0.65 : 0.28, 0.075, "triangle");
  });
}

/* ---------------- Timer Cleanup Helper ---------------- */
function clearFlowTimers() {
  if (loadingTimer) {
    window.clearInterval(loadingTimer);
    loadingTimer = null;
  }
  if (loadingAdvanceTimer) {
    window.clearTimeout(loadingAdvanceTimer);
    loadingAdvanceTimer = null;
  }
  if (scanInterval) {
    window.clearInterval(scanInterval);
    scanInterval = null;
  }
  if (scanAdvanceTimer) {
    window.clearTimeout(scanAdvanceTimer);
    scanAdvanceTimer = null;
  }
  if (transitionTimer) {
    window.clearTimeout(transitionTimer);
    transitionTimer = null;
  }
  stopMoodParticles();
  isTransitioning = false;
}

/* ---------------- Mood Stickers & Ambient Mood Particles ---------------- */
const MOOD_STICKER_SVGS = {
  really_no: `<svg viewBox="0 0 24 24" width="22" height="22" fill="#7cb8f7" aria-hidden="true"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
  why: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#6ea2eb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" fill="#e5f1ff"/><line x1="9" y1="18" x2="9" y2="21"/><line x1="13" y1="18" x2="13" y2="21"/></svg>`,
  only_you: `<svg viewBox="0 0 24 24" width="22" height="22" fill="#ff6ea7" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
};

const DROP_SVG = (size, color) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" aria-hidden="true"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`;
const SPARK_SVG = (size, color) =>
  `<svg viewBox="0 0 28 28" width="${size}" height="${size}" fill="${color}" aria-hidden="true"><path d="M14 2C14.8 9.2 18.8 13.2 26 14C18.8 14.8 14.8 18.8 14 26C13.2 18.8 9.2 14.8 2 14C9.2 13.2 13.2 9.2 14 2Z"/></svg>`;

function stopMoodParticles() {
  if (moodParticleTimer) {
    window.clearInterval(moodParticleTimer);
    moodParticleTimer = null;
  }
  moodParticles.innerHTML = "";
}

function spawnTearDrop() {
  if (reducedMotion || document.hidden) return;
  const el = document.createElement("span");
  el.className = "mood-drop";
  const size = 11 + Math.floor(Math.random() * 10);
  const colors = ["#9fd0ff", "#b8dcff", "#ffc0d8", "#d2e5ff"];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const duration = 3.6 + Math.random() * 2.4;

  el.style.left = `${4 + Math.random() * 92}%`;
  el.style.animationDuration = `${duration}s`;
  el.style.setProperty("--drop-x", `${(Math.random() - 0.5) * 32}px`);
  el.innerHTML = DROP_SVG(size, color);

  moodParticles.appendChild(el);
  window.setTimeout(() => el.remove(), (duration + 0.3) * 1000);
}

function spawnWarmSparkle() {
  if (reducedMotion || document.hidden) return;
  const el = document.createElement("span");
  el.className = "mood-spark";
  const size = 12 + Math.floor(Math.random() * 14);
  const colors = ["#ff85b3", "#ffb3cf", "#ffe0ec", "#ff6ea7"];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const duration = 4.5 + Math.random() * 3;

  el.style.left = `${4 + Math.random() * 92}%`;
  el.style.animationDuration = `${duration}s`;
  el.style.setProperty("--spark-x", `${(Math.random() - 0.5) * 70}px`);
  el.innerHTML = SPARK_SVG(size, color);

  moodParticles.appendChild(el);
  window.setTimeout(() => el.remove(), (duration + 0.3) * 1000);
}

function startMoodParticles(screenName) {
  stopMoodParticles();
  if (reducedMotion) return;

  if (screenName === "really_no" || screenName === "why") {
    const rate = screenName === "why" ? 360 : 620;
    for (let i = 0; i < (screenName === "why" ? 5 : 3); i++) {
      window.setTimeout(() => {
        if (currentScreen === screenName) spawnTearDrop();
      }, i * 180);
    }
    moodParticleTimer = window.setInterval(spawnTearDrop, rate);
  } else if (screenName === "only_you") {
    for (let i = 0; i < 6; i++) {
      window.setTimeout(() => {
        if (currentScreen === "only_you") spawnWarmSparkle();
      }, i * 200);
    }
    moodParticleTimer = window.setInterval(spawnWarmSparkle, 480);
  }
}

function spawnSadPop(originX, originY) {
  if (reducedMotion) return;
  const colors = ["#8cc3fa", "#ff94bd", "#b7d7f7", "#ffc0d8"];
  for (let i = 0; i < 8; i++) {
    const el = document.createElement("span");
    el.className = "sad-pop";
    const angle = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.35;
    const dist = 36 + Math.random() * 48;
    el.style.left = `${originX}px`;
    el.style.top = `${originY}px`;
    el.style.setProperty("--sx", `${Math.cos(angle) * dist}px`);
    el.style.setProperty("--sy", `${Math.sin(angle) * dist + 14}px`);
    el.style.setProperty("--sr", `${(Math.random() - 0.5) * 50}deg`);
    el.innerHTML = DROP_SVG(12 + Math.floor(Math.random() * 7), colors[i % colors.length]);
    document.body.appendChild(el);
    window.setTimeout(() => el.remove(), 950);
  }
}

/* ---------------- Floating Ambient Hearts ---------------- */
const HEART_COLORS = ["#ff94bd", "#ffc0d8", "#ff6ea7", "#ffb3cf", "#ff85b3"];
const HEART_SVG = (size, color) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;

function spawnAmbientHeart() {
  if (reducedMotion || document.hidden) return;
  const el = document.createElement("span");
  el.className = "ambient-heart";
  const size = 12 + Math.floor(Math.random() * 18);
  const color = HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)];
  const left = Math.random() * 96;
  const duration = 9 + Math.random() * 8;
  const driftX = `${(Math.random() - 0.5) * 90}px`;
  const maxOpacity = currentScreen === "love" ? 0.72 : 0.42;

  el.style.left = `${left}%`;
  el.style.animationDuration = `${duration}s`;
  el.style.setProperty("--drift-x", driftX);
  el.style.setProperty("--max-opacity", String(maxOpacity));
  el.innerHTML = HEART_SVG(size, color);

  floatingHearts.appendChild(el);
  window.setTimeout(() => el.remove(), (duration + 0.5) * 1000);
}

for (let i = 0; i < 6; i++) {
  window.setTimeout(spawnAmbientHeart, i * 380);
}
window.setInterval(spawnAmbientHeart, 1300);

function spawnHeartBurst(originX, originY, count = 12) {
  if (reducedMotion) return;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "burst-heart";
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = 55 + Math.random() * 95;
    const bx = `${Math.cos(angle) * dist}px`;
    const by = `${Math.sin(angle) * dist - 40}px`;
    const size = 14 + Math.floor(Math.random() * 16);
    const color = HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)];
    el.style.left = `${originX}px`;
    el.style.top = `${originY}px`;
    el.style.setProperty("--bx", bx);
    el.style.setProperty("--by", by);
    el.style.setProperty("--br", `${(Math.random() - 0.5) * 60}deg`);
    el.innerHTML = HEART_SVG(size, color);
    document.body.appendChild(el);
    window.setTimeout(() => el.remove(), 1150);
  }
}

/* ---------------- Pastel Confetti (Love Page) ---------------- */
function resizeConfetti() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  confettiCanvas.width = window.innerWidth * dpr;
  confettiCanvas.height = window.innerHeight * dpr;
  const ctx = confettiCanvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeConfetti);
resizeConfetti();

function launchConfetti(burstCount = 90) {
  if (reducedMotion) return;
  const colors = ["#ff5c97", "#ff85b3", "#ffc0d8", "#ffe0ec", "#ffffff", "#ffadc9"];
  for (let i = 0; i < burstCount; i++) {
    confettiParticles.push({
      x: Math.random() * window.innerWidth,
      y: -20 - Math.random() * 180,
      vx: (Math.random() - 0.5) * 2.4,
      vy: 2 + Math.random() * 3.2,
      size: 6 + Math.random() * 7,
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.12,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: Math.random() > 0.45 ? "heart" : "petal",
      alpha: 0.95,
    });
  }
  if (!confettiRaf) {
    confettiRaf = requestAnimationFrame(tickConfetti);
  }
}

function drawMiniHeart(ctx, size) {
  const s = size * 0.55;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.6);
  ctx.bezierCurveTo(-s * 1.4, -s * 0.2, -s * 0.7, -s * 1.4, 0, -s * 0.4);
  ctx.bezierCurveTo(s * 0.7, -s * 1.4, s * 1.4, -s * 0.2, 0, s * 0.6);
  ctx.fill();
}

function tickConfetti() {
  const ctx = confettiCanvas.getContext("2d");
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  confettiParticles = confettiParticles.filter((p) => p.y < window.innerHeight + 30 && p.alpha > 0.05);

  for (const p of confettiParticles) {
    p.x += p.vx + Math.sin(p.y * 0.025) * 0.7;
    p.y += p.vy;
    p.rotation += p.vr;
    if (p.y > window.innerHeight * 0.8) {
      p.alpha -= 0.018;
    }

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.fillStyle = p.color;
    if (p.shape === "heart") {
      drawMiniHeart(ctx, p.size);
    } else {
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 0.6, p.size * 0.35, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  if (confettiParticles.length > 0) {
    confettiRaf = requestAnimationFrame(tickConfetti);
  } else {
    confettiRaf = null;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

/* ---------------- Stage 1: Loading Sequence ---------------- */
function startLoadingSequence() {
  let pct = 0;
  loadingFill.style.transform = "scaleX(0)";
  loadingBar.setAttribute("aria-valuenow", "0");
  loadingMeta.textContent = "กำลังโหลดหัวใจ 0%";

  loadingTimer = window.setInterval(() => {
    pct = Math.min(100, pct + (pct < 70 ? 6 : 8));
    loadingFill.style.transform = `scaleX(${pct / 100})`;
    loadingBar.setAttribute("aria-valuenow", String(pct));

    if (pct < 40) {
      loadingMeta.textContent = `กำลังจัดเตรียมหัวใจ... ${pct}%`;
    } else if (pct < 85) {
      loadingMeta.textContent = `กำลังเติมความน่ารัก... ${pct}%`;
    } else if (pct < 100) {
      loadingMeta.textContent = `ใกล้เสร็จแล้วนะ... ${pct}%`;
    } else {
      loadingMeta.textContent = "พร้อมแล้ว! 100%";
      window.clearInterval(loadingTimer);
      loadingTimer = null;
      loadingAdvanceTimer = window.setTimeout(() => {
        if (currentScreen === "loading") {
          goToScreen("intro");
        }
      }, 420);
    }
  }, reducedMotion ? 20 : 120);
}

/* ---------------- Stage 3: Fingerprint Sincerity Scan ---------------- */
function resetScannerUI() {
  isScanning = false;
  scanCompleted = false;
  scanBtn.disabled = false;
  scanBtn.classList.remove("is-scanning", "is-complete");
  scanDoneBadge.hidden = true;
  scanRingProgress.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
  scanBarFill.style.transform = "scaleX(0)";
  scanPercent.textContent = "0%";
  scanStatus.textContent = "แตะที่ลายนิ้วมือเพื่อเริ่มสแกนความจริงใจ";
}

function startSincerityScan() {
  if (isScanning || scanCompleted || currentScreen !== "scan") return;
  isScanning = true;
  scanBtn.classList.add("is-scanning");
  scanStatus.textContent = "กำลังสแกนความจริงใจ...";

  let pct = 1;
  const updateVisual = (value) => {
    const ratio = value / 100;
    scanPercent.textContent = `${value}%`;
    scanRingProgress.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - ratio));
    scanBarFill.style.transform = `scaleX(${ratio})`;
  };

  updateVisual(pct);

  scanInterval = window.setInterval(() => {
    pct = Math.min(100, pct + (reducedMotion ? 10 : 2));
    updateVisual(pct);

    if (pct < 35) {
      scanStatus.textContent = "กำลังสแกนความจริงใจ...";
    } else if (pct < 70) {
      scanStatus.textContent = "กำลังตรวจจับจังหวะหัวใจ...";
    } else if (pct < 100) {
      scanStatus.textContent = "ความจริงใจกำลังพุ่งสูงขึ้น...";
    }

    if (pct % 12 === 0 && pct < 100) {
      playScanTick(pct);
    }

    if (pct >= 100) {
      window.clearInterval(scanInterval);
      scanInterval = null;
      isScanning = false;
      scanCompleted = true;
      scanBtn.classList.remove("is-scanning");
      scanBtn.classList.add("is-complete");
      scanBtn.disabled = true;
      scanDoneBadge.hidden = false;
      scanStatus.textContent = "สแกนสำเร็จ! ความจริงใจเต็ม 100%";

      const rect = scanBtn.getBoundingClientRect();
      spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 14);
      playScanDoneSound();

      scanAdvanceTimer = window.setTimeout(() => {
        if (currentScreen === "scan") {
          goToScreen("ask");
        }
      }, 950);
    }
  }, reducedMotion ? 18 : 42);
}

/* ---------------- Dynamic "เป็น" Growth & Safe "ไม่เป็น" Dodge ---------------- */
function setYesButtonSize(tier) {
  yesBtn.style.setProperty("--yes-pad-y", `${tier.padY}px`);
  yesBtn.style.setProperty("--yes-pad-x", `${tier.padX}px`);
  yesBtn.style.setProperty("--yes-font", `${tier.font}rem`);
  yesBtn.style.setProperty("--yes-scale", "1");
  noBtn.style.setProperty("--no-scale", String(tier.noScale));
  yesBtn.classList.toggle("is-glowing", Boolean(tier.glow));
}

function resetNoButtonOffset() {
  noBtn.classList.remove("is-dodging", "is-shy-final", "is-hiding");
  noBtn.style.opacity = "";
  noBtn.style.setProperty("--tx", "0px");
  noBtn.style.setProperty("--ty", "0px");
  noBtn.style.setProperty("--hide-x", "0px");
  noBtn.style.setProperty("--hide-y", "0px");
}

function dodgeNoButton(dodgeStep) {
  const prevTx = parseFloat(noBtn.style.getPropertyValue("--tx")) || 0;
  const prevTy = parseFloat(noBtn.style.getPropertyValue("--ty")) || 0;
  const rect = noBtn.getBoundingClientRect();
  // Base (untranslated) bounding box of noBtn
  const baseLeft = rect.left - prevTx;
  const baseRight = rect.right - prevTx;
  const baseTop = rect.top - prevTy;
  const baseBottom = rect.bottom - prevTy;

  const yesRect = yesBtn.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();
  const dotsRect = dotsEl.getBoundingClientRect();
  const upperBound = Math.max(
    subtitleEl.getBoundingClientRect().bottom,
    hintBubble.hidden ? 0 : hintBubble.getBoundingClientRect().bottom
  );

  // Relative offsets tried in varied order so each of the 3 dodges jumps noticeably
  const pool = [
    { x: 52, y: 46 },
    { x: -120, y: 48 },
    { x: -34, y: 66 },
    { x: 64, y: 12 },
    { x: -146, y: 14 },
    { x: 18, y: 58 },
    { x: -84, y: 36 },
    { x: 0, y: 54 },
  ];

  const safePad = 14;
  let chosen = null;

  for (let offset = 0; offset < pool.length; offset++) {
    const idx = (dodgeStep * 2 + offset) % pool.length;
    if (idx === lastDodgeIndex) continue;

    const c = pool[idx];
    const nextLeft = baseLeft + c.x;
    const nextRight = baseRight + c.x;
    const nextTop = baseTop + c.y;
    const nextBottom = baseBottom + c.y;

    const insideCard =
      nextLeft >= cardRect.left + safePad &&
      nextRight <= cardRect.right - safePad &&
      nextTop >= upperBound + 6 &&
      nextBottom <= dotsRect.top - 10;

    const overlapsYes = !(
      nextRight + 10 < yesRect.left ||
      nextLeft - 10 > yesRect.right ||
      nextBottom + 8 < yesRect.top ||
      nextTop - 8 > yesRect.bottom
    );

    const movedEnough = Math.hypot(c.x - prevTx, c.y - prevTy) > 28;

    if (insideCard && !overlapsYes && movedEnough) {
      chosen = c;
      lastDodgeIndex = idx;
      break;
    }
  }

  // Fallback: center safely below "เป็น" inside the card
  if (!chosen) {
    const cardCenterX = (cardRect.left + cardRect.right) / 2;
    const btnCenterX = (baseLeft + baseRight) / 2;
    const altX = cardCenterX - btnCenterX + (dodgeStep % 2 === 0 ? 48 : -48);
    const maxTx = cardRect.right - safePad - baseRight;
    const minTx = cardRect.left + safePad - baseLeft;
    const clampedX = Math.max(minTx, Math.min(maxTx, altX));

    const targetY = yesRect.bottom + 14 - baseTop;
    const maxTy = dotsRect.top - 10 - baseBottom;
    const clampedY = Math.min(maxTy, Math.max(0, targetY));
    chosen = { x: clampedX, y: clampedY };
  }

  noBtn.classList.add("is-dodging");
  noBtn.style.setProperty("--tx", `${Math.round(chosen.x)}px`);
  noBtn.style.setProperty("--ty", `${Math.round(chosen.y)}px`);
}

/* ---------------- Screen Rendering & Transitions ---------------- */
function updateHint(text) {
  if (!text) {
    hintBubble.hidden = true;
    hintBubble.textContent = "";
    return;
  }
  hintBubble.textContent = text;
  hintBubble.hidden = false;
  hintBubble.style.animation = "none";
  void hintBubble.offsetWidth;
  hintBubble.style.animation = "";
}

function applyScreen(name) {
  const data = SCREENS[name];
  if (!data) return;

  currentScreen = name;
  badgeText.textContent = data.badge;
  titleEl.textContent = data.title;
  // Preserve explicit line break for subtitle cleanly via white-space / text
  subtitleEl.innerHTML = data.subtitle.replace(/\n/g, "<br>");
  capooGif.src = data.gif;
  capooGif.alt = data.alt;

  card.classList.toggle("is-sad", data.mood === "sad");
  card.classList.toggle("is-sad-really", name === "really_no");
  card.classList.toggle("is-sad-why", name === "why");
  card.classList.toggle("is-scan", data.mood === "scan");
  card.classList.toggle("is-only-you", data.mood === "only_you");
  card.classList.toggle("is-love", data.mood === "love");

  // Subtle background tint mood shift
  document.body.classList.toggle("mood-really-no", name === "really_no");
  document.body.classList.toggle("mood-why", name === "why");
  document.body.classList.toggle("mood-only-you", name === "only_you");

  // Mood sticker on GIF frame
  if (MOOD_STICKER_SVGS[name]) {
    moodSticker.innerHTML = MOOD_STICKER_SVGS[name];
    moodSticker.hidden = false;
  } else {
    moodSticker.hidden = true;
    moodSticker.innerHTML = "";
  }

  // Trigger playful sad wobble when entering "really_no" or "why"
  card.classList.remove("is-sad-wobble");
  if ((name === "really_no" || name === "why") && !reducedMotion) {
    void card.offsetWidth;
    card.classList.add("is-sad-wobble");
  }

  // Ambient mood particles (tears on sad/why, warm sparkles on only_you)
  startMoodParticles(name);

  // Toggle stage containers cleanly
  loadingBox.hidden = name !== "loading";
  introBox.hidden = name !== "intro";
  scanBox.hidden = name !== "scan";
  promisePillsEl.hidden = name !== "only_you";
  loveExtras.hidden = name !== "love";

  if (name === "only_you") {
    promiseButtons.forEach((b) => b.classList.remove("is-tapped"));
  }

  const isChoiceScreen = ["ask", "really_no", "why", "only_you"].includes(name);
  actionsEl.hidden = !isChoiceScreen;
  dotsEl.hidden = !isChoiceScreen;

  resetNoButtonOffset();
  yesBtn.classList.remove("is-hero-yes");
  updateHint("");

  if (name === "loading") {
    startLoadingSequence();
  } else if (name === "scan") {
    resetScannerUI();
  } else if (name === "love") {
    heartCount = 1;
    heartCounter.textContent = `ส่งหัวใจให้กันแล้ว ${heartCount} ดวง`;
  } else if (isChoiceScreen) {
    yesText.textContent = data.yesText;
    noText.textContent = data.noText;

    if (name === "ask") {
      setYesButtonSize(ASK_YES_TIERS[Math.min(askNoClicks, ASK_YES_TIERS.length - 1)]);
    } else {
      setYesButtonSize({
        padY: data.yesPadY,
        padX: data.yesPadX,
        font: data.yesFont,
        noScale: data.noScale,
        glow: data.glow,
      });
    }

    if (data.heroYes) {
      yesBtn.classList.add("is-hero-yes");
    }
    if (data.hideNo) {
      noBtn.classList.add("is-hiding");
    }

    dotItems.forEach((dot, idx) => {
      dot.classList.toggle("is-active", idx === data.step);
      dot.classList.toggle("is-visited", idx < data.step);
    });
  }
}

function goToScreen(name, onAfter) {
  if (isTransitioning) return;
  isTransitioning = true;
  card.classList.add("is-transitioning");

  transitionTimer = window.setTimeout(() => {
    transitionTimer = null;
    applyScreen(name);
    card.classList.remove("is-transitioning");
    isTransitioning = false;
    if (onAfter) onAfter();
  }, reducedMotion ? 10 : 210);
}

/* ---------------- Event Handlers ---------------- */
nextBtn.addEventListener("click", () => {
  playNextSound();
  goToScreen("scan");
});

scanBtn.addEventListener("click", startSincerityScan);

yesBtn.addEventListener("click", () => {
  const rect = yesBtn.getBoundingClientRect();
  spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 18);
  playLoveFanfare();

  goToScreen("love", () => {
    launchConfetti(105);
    window.setTimeout(() => launchConfetti(55), 550);
  });
});

noBtn.addEventListener("click", () => {
  if (currentScreen === "ask") {
    askNoClicks += 1;
    const tier = ASK_YES_TIERS[Math.min(askNoClicks, ASK_YES_TIERS.length - 1)];
    setYesButtonSize(tier);

    // Clicks 1..3: "เป็น" grows larger each time
    if (askNoClicks <= 3) {
      capooGif.src = DODGE_GIF;
      capooGif.alt = "บัคแคตคาปูเขินอายและรอคำตอบ";
      const growHints = [
        "เอ๊ะ กดผิดหรือเปล่าน้า? ลองกด เป็น ดูสิ",
        "ปุ่ม เป็น ใหญ่ขึ้นอีกแล้วนะ!",
        "แน่ใจหรอว่าจะไม่กด เป็น จริงๆ อะ...",
      ];
      updateHint(growHints[askNoClicks - 1]);
      playDodgeSound();
      return;
    }

    // Clicks 4..6: button runs away 3 MORE times while "เป็น" keeps growing
    if (askNoClicks <= 6) {
      const dodgeNumber = askNoClicks - 3; // 1, 2, 3
      const dodgeHints = [
        "อุ๊ย ปุ่มหนีไปเลย! จับไม่ทันหรอก",
        "ฮึบ! หลบอีกทีนะ กด เป็น เถอะน้า",
        "โอ๊ย จะดื้อไปถึงไหนเนี่ย...",
      ];
      updateHint(dodgeHints[dodgeNumber - 1]);
      // Compute safe dodge position after hint layout updates
      window.requestAnimationFrame(() => dodgeNoButton(dodgeNumber));
      playDodgeSound();
      return;
    }

    // Click 7: -> "ไม่เป็นจริงๆหรอ"
    playSadSound();
    goToScreen("really_no");
    return;
  }

  if (currentScreen === "really_no") {
    const r = noBtn.getBoundingClientRect();
    spawnSadPop(r.left + r.width / 2, r.top + r.height / 2);
    playSadSound();
    goToScreen("why");
    return;
  }

  if (currentScreen === "why") {
    const r = noBtn.getBoundingClientRect();
    spawnSadPop(r.left + r.width / 2, r.top + r.height / 2);
    playHopefulSound();
    goToScreen("only_you");
    return;
  }

  if (currentScreen === "only_you") {
    hideClickCount += 1;
    const hideHints = [
      "ปุ่มนี้แอบอยู่ตรงมุมนะ ลองกดปุ่ม เป็น ใหญ่ๆ ตรงกลางแทนเถอะ",
      "เค้าจะมีแค่เธอคนเดียวเลย กด เป็น ให้เค้าหน่อยนะ",
      "หาปุ่ม เป็น เจอมั้ย? มันเด่นที่สุดเลยน้า",
    ];
    updateHint(hideHints[Math.min(hideClickCount - 1, hideHints.length - 1)]);
    noBtn.style.setProperty("--hide-x", `${Math.min(10, hideClickCount * 3)}px`);
    noBtn.style.setProperty("--hide-y", `${Math.min(6, hideClickCount * 2)}px`);
    noBtn.style.opacity = String(Math.max(0.18, 0.34 - hideClickCount * 0.05));
    playSadSound();
  }
});

promiseButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.add("is-tapped");
    const msg = btn.getAttribute("data-msg") || "เค้าจะมีแค่เธอคนเดียวเลย";
    updateHint(msg);
    const rect = btn.getBoundingClientRect();
    spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 8);
    playHeartSound();
  });
});

kissBtn.addEventListener("click", () => {
  heartCount += 1;
  heartCounter.textContent = `ส่งหัวใจให้กันแล้ว ${heartCount} ดวง`;
  const rect = kissBtn.getBoundingClientRect();
  spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 14);
  launchConfetti(28);
  playHeartSound();
});

function restartFlow() {
  clearFlowTimers();
  askNoClicks = 0;
  lastDodgeIndex = -1;
  hideClickCount = 0;
  confettiParticles = [];
  goToScreen("loading");
}

replayBtn.addEventListener("click", restartFlow);
resetBtn.addEventListener("click", restartFlow);

soundBtn.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundBtn.setAttribute("aria-pressed", String(soundEnabled));
  soundOnIcon.hidden = !soundEnabled;
  soundOffIcon.hidden = soundEnabled;
  if (soundEnabled) playHeartSound();
});

// Start from the loading screen!
applyScreen("loading");
