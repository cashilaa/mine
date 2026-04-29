// ── PAGE ORDER (for nav dots)
const PAGES = [
  'index.html','intro.html','timeline.html',
  'gallery.html','open-when.html','quiz.html',
  'music.html','final.html'
];

// ── NAV DOTS
function buildNavDots() {
  const nav = document.getElementById('nav-dots');
  if (!nav) return;
  const current = location.pathname.split('/').pop() || 'index.html';
  PAGES.forEach(p => {
    const a = document.createElement('a');
    a.href = p;
    if (p === current) a.classList.add('active');
    a.addEventListener('click', e => { e.preventDefault(); navigateTo(p); });
    nav.appendChild(a);
  });
}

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

  // wire nav links
  document.querySelectorAll('a[data-nav]').forEach(a => {
    a.addEventListener('click', e => { e.preventDefault(); navigateTo(a.getAttribute('href')); });
  });
});
