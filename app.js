// Register service worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js');
  });
}

// Handle install prompt
let deferredPrompt;
const installBtn = document.getElementById('installBtn');
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.hidden = false;
});
installBtn?.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.hidden = true;
});

// Audio setup (looping)
const sounds = {
  rain: new Audio('assets/rain.wav'),
  ocean: new Audio('assets/ocean.wav'),
  white: new Audio('assets/white.wav'),
};
for (const a of Object.values(sounds)) { a.loop = true; a.volume = 0.7; }

// Play/pause + volume controls
document.querySelectorAll('.card').forEach(card => {
  const key = card.dataset.sound;
  const btn = card.querySelector('.play');
  const vol = card.querySelector('.volume');
  btn.addEventListener('click', () => {
    const audio = sounds[key];
    if (audio.paused) {
      audio.play();
      btn.textContent = 'Pause';
    } else {
      audio.pause();
      btn.textContent = 'Play';
    }
  });
  vol.addEventListener('input', e => {
    sounds[key].volume = parseFloat(e.target.value);
  });
});
