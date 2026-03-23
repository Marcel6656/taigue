/* ── Formulaire de contact ── */
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.form-submit');
  btn.textContent = 'Message envoyé ✓';
  btn.style.background = '#16a34a';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Envoyer ma demande →';
    btn.style.background = 'var(--ink)';
    btn.disabled = false;
    e.target.reset();
  }, 3500);
}

/* ── Animation d'apparition au scroll ── */
const obs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }, i * 80);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.service-row, .contact-card, .atout').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  obs.observe(el);
});

/* ── Carrousel réalisations (auto-slide) ── */
const track = document.getElementById('sliderTrack');
const dotsContainer = document.getElementById('sliderDots');
const cards = track ? track.querySelectorAll('.slide-card') : [];
let current = 0;
let autoSlideTimer = null;

if (track && cards.length) {

  /* Créer les points */
  cards.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => { goTo(i); resetAuto(); });
    dotsContainer.appendChild(dot);
  });

  function updateDots() {
    dotsContainer.querySelectorAll('.slider-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  function goTo(idx) {
    current = ((idx % cards.length) + cards.length) % cards.length;
    const cardW = cards[0].offsetWidth + 20;
    track.scrollTo({ left: current * cardW, behavior: 'smooth' });
    updateDots();
  }

  /* Auto-slide toutes les 3 secondes */
  function startAuto() {
    autoSlideTimer = setInterval(() => {
      goTo(current + 1);
    }, 3000);
  }

  function resetAuto() {
    clearInterval(autoSlideTimer);
    startAuto();
  }

  /* Boutons manuels */
  document.getElementById('sliderPrev').addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  document.getElementById('sliderNext').addEventListener('click', () => { goTo(current + 1); resetAuto(); });

  /* Sync dots au scroll manuel */
  track.addEventListener('scroll', () => {
    const cardW = cards[0].offsetWidth + 20;
    current = Math.round(track.scrollLeft / cardW);
    updateDots();
  });

  /* Pause au survol, reprise à la sortie */
  track.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
  track.addEventListener('mouseleave', () => startAuto());

  /* Drag to scroll */
  let isDown = false, startX, scrollLeft;
  track.addEventListener('mousedown', e => {
    isDown = true;
    track.classList.add('grabbing');
    startX = e.pageX - track.offsetLeft;
    scrollLeft = track.scrollLeft;
    clearInterval(autoSlideTimer);
  });
  track.addEventListener('mouseleave', () => { isDown = false; track.classList.remove('grabbing'); });
  track.addEventListener('mouseup', () => { isDown = false; track.classList.remove('grabbing'); resetAuto(); });
  track.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    track.scrollLeft = scrollLeft - (x - startX);
  });

  /* Swipe tactile (mobile) */
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; clearInterval(autoSlideTimer); });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
    resetAuto();
  });

  /* Démarrer */
  startAuto();
}

/* ── Barres de progression hero ── */
const heroStats = document.getElementById('heroStats');
if (heroStats) {
  setTimeout(() => {
    heroStats.querySelectorAll('.progress-fill').forEach((bar, i) => {
      setTimeout(() => {
        bar.style.width = bar.dataset.width + '%';
      }, 600 + i * 250);
    });
  }, 300);
}
