/* ============================================================
   main.js  |  Music Player Logic
   ============================================================ */

const AUDIO_SRC = "audio/there-is-a-light-that-never-goes-out-piano-cover.mp3";

const loadingScreen = document.getElementById("loadingScreen");
if (loadingScreen) {
  const pageLoaded = document.readyState === "complete"
    ? Promise.resolve()
    : new Promise((resolve) => window.addEventListener("load", resolve, { once: true }));
  const loadingFallback = new Promise((resolve) => window.setTimeout(resolve, 5000));
  const minimumDisplayTime = new Promise((resolve) => window.setTimeout(resolve, 700));

  Promise.all([Promise.race([pageLoaded, loadingFallback]), minimumDisplayTime]).then(() => {
    loadingScreen.classList.add("is-ready");
    loadingScreen.setAttribute("aria-hidden", "true");
  });
}

let isPlaying = false;
const audio = new Audio(AUDIO_SRC);
audio.preload = "metadata";

const playBtn = document.getElementById("playBtn");
const iconPlay = playBtn.querySelector(".icon-play");
const iconPause = playBtn.querySelector(".icon-pause");
const progressFill = document.getElementById("progressFill");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");
const trackTitle = document.getElementById("trackTitle");
const trackCopy = trackTitle.querySelector(".player__track-copy");

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
}

function setPlaying(playing) {
  isPlaying = playing;
  iconPlay.classList.toggle("hidden", playing);
  iconPause.classList.toggle("hidden", !playing);
  playBtn.setAttribute("aria-label", playing ? "Pause" : "Play");
}

function updateProgress() {
  const totalSeconds = Number.isFinite(audio.duration) ? audio.duration : 0;
  const elapsedSeconds = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
  const progress = totalSeconds > 0 ? (elapsedSeconds / totalSeconds) * 100 : 0;

  progressFill.style.width = `${progress}%`;
  currentTime.textContent = formatTime(elapsedSeconds);
  duration.textContent = totalSeconds > 0 ? formatTime(totalSeconds) : "0:00";
}

function updateTrackMarquee() {
  const isOverflowing = trackCopy.getBoundingClientRect().width > trackTitle.clientWidth + 1;
  trackTitle.classList.toggle("is-overflowing", isOverflowing);
}

async function play() {
  try {
    await audio.play();
    setPlaying(true);
  } catch (error) {
    setPlaying(false);
    console.error("Audio playback could not start.", error);
  }
}

function pause() {
  audio.pause();
  setPlaying(false);
}

function restartTrack() {
  audio.currentTime = 0;
  updateProgress();
}

playBtn.addEventListener("click", () => {
  isPlaying ? pause() : play();
});

document.getElementById("prevBtn").addEventListener("click", restartTrack);
document.getElementById("nextBtn").addEventListener("click", restartTrack);

audio.addEventListener("loadedmetadata", updateProgress);
audio.addEventListener("durationchange", updateProgress);
audio.addEventListener("timeupdate", updateProgress);
audio.addEventListener("ended", () => {
  audio.currentTime = 0;
  setPlaying(false);
  updateProgress();
});
audio.addEventListener("pause", () => setPlaying(false));

window.addEventListener("resize", updateTrackMarquee);
window.addEventListener("load", updateTrackMarquee);
updateTrackMarquee();
updateProgress();
