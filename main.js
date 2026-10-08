/* ============================================================
   main.js  |  Music Player Logic
   Sections: State, Elements, Controls, Progress, Init
   ============================================================
   To connect real audio: set AUDIO_SRC to a file or URL.
   ============================================================ */

// ── CONFIG ── (replace src with a real audio file when ready)
const AUDIO_SRC = "";        // e.g. "audio/song.mp3"
const TOTAL_SECONDS = 204;   // 3:24 — matches displayed duration

// ── STATE ──
let isPlaying = false;
let currentSeconds = 0;
let intervalId = null;
let audio = null;

// ── ELEMENTS ──
const playBtn      = document.getElementById("playBtn");
const iconPlay     = playBtn.querySelector(".icon-play");
const iconPause    = playBtn.querySelector(".icon-pause");
const progressFill = document.getElementById("progressFill");
const currentTime  = document.getElementById("currentTime");

// ── HELPERS ──
function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function updateProgress() {
  if (currentSeconds >= TOTAL_SECONDS) {
    pause();
    currentSeconds = 0;
  }
  const pct = (currentSeconds / TOTAL_SECONDS) * 100;
  progressFill.style.width = `${pct}%`;
  currentTime.textContent  = formatTime(currentSeconds);
}

// ── PLAY / PAUSE ──
function play() {
  isPlaying = true;
  iconPlay.classList.add("hidden");
  iconPause.classList.remove("hidden");

  // Use real Audio if src is set
  if (AUDIO_SRC) {
    if (!audio) audio = new Audio(AUDIO_SRC);
    audio.currentTime = currentSeconds;
    audio.play();
    audio.addEventListener("timeupdate", () => {
      currentSeconds = audio.currentTime;
      updateProgress();
    });
  } else {
    // Simulate progress when no file is attached
    intervalId = setInterval(() => {
      currentSeconds++;
      updateProgress();
    }, 1000);
  }
}

function pause() {
  isPlaying = false;
  iconPlay.classList.remove("hidden");
  iconPause.classList.add("hidden");
  clearInterval(intervalId);
  if (audio) audio.pause();
}

// ── CONTROLS ──
playBtn.addEventListener("click", () => {
  isPlaying ? pause() : play();
});

document.getElementById("prevBtn").addEventListener("click", () => {
  currentSeconds = 0;
  updateProgress();
  if (isPlaying) { pause(); play(); }
});

document.getElementById("nextBtn").addEventListener("click", () => {
  currentSeconds = 0;
  updateProgress();
  if (isPlaying) { pause(); play(); }
});

// ── INIT ──
updateProgress();
