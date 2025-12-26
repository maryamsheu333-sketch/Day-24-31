const video = document.getElementById('video-player');
const toggle = document.getElementById('toggle-play');
const progressContainer = document.getElementById('progress-container');
const progressBar = document.getElementById('progress-bar');
const volumeSlider = document.getElementById('volume');
const speedSelect = document.getElementById('speed');
const currentTimeDisplay = document.getElementById('current-time');
const durationDisplay = document.getElementById('duration');

// 1. Play & Pause Logic
function togglePlay() {
    if (video.paused) {
        video.play();
        toggle.textContent = '⏸️';
    } else {
        video.pause();
        toggle.textContent = '▶️';
    }
}

// 2. Progress Bar Sync
function handleProgress() {
    const percent = (video.currentTime / video.duration) * 100;
    progressBar.style.width = `${percent}%`;
    
    // Update Time Text
    currentTimeDisplay.textContent = formatTime(video.currentTime);
}

function formatTime(time) {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

// 3. Scrubbing (Clicking the bar to jump time)
function scrub(e) {
    const scrubTime = (e.offsetX / progressContainer.offsetWidth) * video.duration;
    video.currentTime = scrubTime;
}

// 4. Volume & Speed
function handleVolume() {
    video.volume = volumeSlider.value;
}

function handleSpeed() {
    video.playbackRate = speedSelect.value;
}

// 5. Event Listeners
video.addEventListener('click', togglePlay);
video.addEventListener('timeupdate', handleProgress);
video.addEventListener('loadedmetadata', () => {
    durationDisplay.textContent = formatTime(video.duration);
});

toggle.addEventListener('click', togglePlay);
volumeSlider.addEventListener('input', handleVolume);
speedSelect.addEventListener('change', handleSpeed);

// Click on progress bar to move video
let mousedown = false;
progressContainer.addEventListener('click', scrub);
progressContainer.addEventListener('mousemove', (e) => mousedown && scrub(e));
progressContainer.addEventListener('mousedown', () => mousedown = true);
progressContainer.addEventListener('mouseup', () => mousedown = false);

// Keyboard support
window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault(); // Prevent page scroll
        togglePlay();
    }
});