/* ===========================================================
   Letters Across the Miles — interaction script
   Handles: envelope click, music start, envelope opening
   sequence, letter page navigation, line-by-line text reveal,
   final screen, replay, and ambient floating hearts.
   =========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  const screens = {
    welcome: document.getElementById('screenWelcome'),
    envelope: document.getElementById('screenEnvelope'),
    letter: document.getElementById('screenLetter'),
    final: document.getElementById('screenFinal'),
  };

  const openEnvelopeBtn = document.getElementById('openEnvelopeBtn');
  const tapHint = document.getElementById('tapHint');
  const envelopeEl = document.getElementById('envelope');
  const sealBtn = document.getElementById('sealBtn');
  const envelopeHint = document.getElementById('envelopeHint');
  const paperEl = document.getElementById('paper');
  const nextBtn = document.getElementById('nextBtn');
  const pageProgress = document.getElementById('pageProgress');
  const replayBtn = document.getElementById('replayBtn');
  const musicToggle = document.getElementById('musicToggle');
  const bgMusic = document.getElementById('bgMusic');
  const ambient = document.getElementById('ambient');

  const pages = Array.from(document.querySelectorAll('.page'));
  const totalPages = pages.length;
  let currentPage = 0;
  let musicStarted = false;

  /* ---------- Screen switching ---------- */

  function showScreen(name) {
    Object.entries(screens).forEach(([key, el]) => {
      if (!el) return;
      if (key === name) {
        el.classList.add('is-active');
        el.setAttribute('aria-hidden', 'false');
      } else {
        el.classList.remove('is-active');
        el.setAttribute('aria-hidden', 'true');
      }
    });
  }

  showScreen('welcome');

  // Tap hint starts pulsing once the welcome animation sequence settles.
  setTimeout(() => tapHint && tapHint.classList.add('is-pulsing'), 2600);

  /* ---------- Music ---------- */

  function startMusicIfNeeded() {
    if (musicStarted) return;
    musicStarted = true;
    bgMusic.volume = 0.55;
    bgMusic.play().catch(() => {
      // Autoplay can still be blocked on some browsers; the button
      // remains available so the user can start it manually.
      musicStarted = false;
    });
    musicToggle.setAttribute('aria-pressed', 'true');
  }

  musicToggle.addEventListener('click', () => {
    if (bgMusic.paused) {
      bgMusic.play().catch(() => {});
      musicToggle.setAttribute('aria-pressed', 'true');
    } else {
      bgMusic.pause();
      musicToggle.setAttribute('aria-pressed', 'false');
    }
  });

  /* ---------- Ambient hearts + sparkles ---------- */

  function spawnAmbient() {
    const isHeart = Math.random() > 0.4;
    const el = document.createElement('span');
    el.className = isHeart ? 'ambient-heart' : 'ambient-sparkle';
    el.textContent = isHeart ? '\u2764' : '\u2726';
    el.style.left = `${Math.random() * 100}%`;
    el.style.setProperty('--drift', `${(Math.random() - 0.5) * 60}px`);
    el.style.animationDuration = `${isHeart ? 9 + Math.random() * 5 : 5 + Math.random() * 3}s`;
    ambient.appendChild(el);
    setTimeout(() => el.remove(), 15000);
  }

  const ambientInterval = setInterval(spawnAmbient, 1400);
  for (let i = 0; i < 3; i++) setTimeout(spawnAmbient, i * 500);

  /* ---------- Screen 1 -> 2: open the envelope screen ---------- */

  openEnvelopeBtn.addEventListener('click', () => {
    startMusicIfNeeded();
    showScreen('envelope');
  });

  /* ---------- Screen 2: break the seal ---------- */

  sealBtn.addEventListener('click', () => {
    startMusicIfNeeded();
    envelopeEl.classList.add('is-opening');
    envelopeHint.style.opacity = '0';

    setTimeout(() => {
      envelopeEl.classList.add('is-departing');
    }, 900);

    setTimeout(() => {
      showScreen('letter');
      paperEl.classList.add('is-unfolded');
      renderPage(0);
    }, 1500);
  });

  /* ---------- Screen 3+4: letter pages ---------- */

  function buildProgressDots() {
    pageProgress.innerHTML = '';
    for (let i = 0; i < totalPages; i++) {
      const dot = document.createElement('span');
      pageProgress.appendChild(dot);
    }
  }
  buildProgressDots();

  function renderPage(index) {
    pages.forEach((page, i) => {
      page.classList.toggle('is-current', i === index);
    });

    const dots = pageProgress.querySelectorAll('span');
    dots.forEach((dot, i) => dot.classList.toggle('is-current', i === index));

    // Line-by-line reveal for the current page.
    const lines = pages[index].querySelectorAll('.page-text');
    lines.forEach((line, i) => {
      line.classList.remove('is-typed');
      // Force reflow so the animation can restart if this page was seen before.
      void line.offsetWidth;
      line.style.animationDelay = `${i * 260}ms`;
      line.classList.add('is-typed');
    });

    nextBtn.textContent = index === totalPages - 1 ? 'Finish \u2764' : 'Next \u2192';
    nextBtn.classList.toggle('is-finished', index === totalPages - 1);

    paperEl.scrollTop = 0;
  }

  nextBtn.addEventListener('click', () => {
    if (currentPage < totalPages - 1) {
      currentPage += 1;
      renderPage(currentPage);
    } else {
      goToFinal();
    }
  });

  /* ---------- Screen 5: final message ---------- */

  function goToFinal() {
    paperEl.classList.remove('is-unfolded');
    setTimeout(() => {
      showScreen('final');
    }, 700);
  }

  replayBtn.addEventListener('click', () => {
    currentPage = 0;
    showScreen('welcome');
  });

});
