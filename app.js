// ── PAGE ORDER (for nav dots)
const PAGES = [
  'index.html','intro.html','timeline.html',
  'gallery.html','open-when.html','quiz.html',
  'music.html','final.html'
];

// ── NAV DOTS
function buildNavDots() {}

// ── PAGE TRANSITION
function navigateTo(url) {
  const cover = document.getElementById('page-cover');
  cover.className = 'slide-in';
  setTimeout(() => { window.location.href = url; }, 440);
}

function pageEnter() {
  const cover = document.getElementById('page-cover');
  cover.className = 'slide-out';
}

// ── MUSIC — 2 songs, auto-play, continuous loop across all pages
// Replace src values with your actual MP3 file paths, e.g. 'song1.mp3'
const TRACKS = [
  { src: 'song1.mp3', title: 'Song Title 1' },
  { src: 'song2.mp3', title: 'Song Title 2' }
];

const audio = new Audio();
let trackIndex = parseInt(sessionStorage.getItem('trackIndex') || '0');
let trackTime  = parseFloat(sessionStorage.getItem('trackTime')  || '0');

audio.src = TRACKS[trackIndex].src;
audio.currentTime = trackTime;

// When a song ends, move to next track
audio.addEventListener('ended', () => {
  trackIndex = (trackIndex + 1) % TRACKS.length;
  sessionStorage.setItem('trackIndex', trackIndex);
  sessionStorage.setItem('trackTime', '0');
  audio.src = TRACKS[trackIndex].src;
  audio.play().catch(() => {});
});

// Save position before leaving page so it resumes on next page
window.addEventListener('beforeunload', () => {
  sessionStorage.setItem('trackIndex', trackIndex);
  sessionStorage.setItem('trackTime', audio.currentTime);
});

function startMusic() {
  audio.play().catch(() => {
    // Browsers block autoplay without user gesture — play on first click instead
    document.addEventListener('click', () => audio.play().catch(() => {}), { once: true });
  });
}

// Keep toggleMusic so music.html player still works
function toggleMusic() {}

// ── MODALS
function openModal(id)  { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('open');
  }
});

// ── HEARTS BURST
function burstHearts(x, y) {
  const emojis = ['❤️','💖','💕','💗','💓','🌹'];
  for (let i = 0; i < 10; i++) {
    const el = document.createElement('span');
    el.className = 'heart-burst';
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.left = (x + (Math.random() - .5) * 120) + 'px';
    el.style.top  = (y + (Math.random() - .5) * 60)  + 'px';
    el.style.animationDelay = (Math.random() * .3) + 's';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1400);
  }
}

// ── SCROLL REVEAL
function initScrollReveal() {
  const els = document.querySelectorAll('.fade-in');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
}

// ── INIT
window.addEventListener('DOMContentLoaded', () => {
  pageEnter();
  buildNavDots();
  initScrollReveal();
  startMusic();
  initSparkles();
  initFloatingHearts();
  initRosePetals();

  // wire nav links
  document.querySelectorAll('a[data-nav]').forEach(a => {
    a.addEventListener('click', e => { e.preventDefault(); navigateTo(a.getAttribute('href')); });
  });
});

// ── SPARKLE CURSOR
function initSparkles() {
  const sparks = ['✨','💥','⭐','💨','❤️','🌸'];
  document.addEventListener('mousemove', e => {
    if (Math.random() > .35) return;
    const el = document.createElement('span');
    el.className = 'sparkle';
    el.textContent = sparks[Math.floor(Math.random() * sparks.length)];
    el.style.left = e.clientX + 'px';
    el.style.top  = e.clientY + 'px';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 700);
  });
}

// ── FLOATING HEARTS
function initFloatingHearts() {
  const hearts = ['❤️','💖','💕','💗','💓','🌹','✨'];
  for (let i = 0; i < 10; i++) {
    const el = document.createElement('span');
    el.className = 'float-heart';
    el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.bottom = '-40px';
    el.style.animationDuration  = (10 + Math.random() * 14) + 's';
    el.style.animationDelay     = (Math.random() * 12) + 's';
    el.style.fontSize = (.7 + Math.random() * 1) + 'rem';
    document.body.appendChild(el);
  }
}

// ── ROSE PETALS
function initRosePetals() {
  const petals = ['🌸','🌹','🌺','🌷','❤️'];
  for (let i = 0; i < 8; i++) {
    const el = document.createElement('span');
    el.className = 'rose-petal';
    el.textContent = petals[Math.floor(Math.random() * petals.length)];
    el.style.left = Math.random() * 100 + 'vw';
    el.style.animationDuration = (8 + Math.random() * 10) + 's';
    el.style.animationDelay    = (Math.random() * 10) + 's';
    el.style.fontSize = (.7 + Math.random() * .9) + 'rem';
    document.body.appendChild(el);
  }
}
