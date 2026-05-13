/* =========================================
   WC ANALYTICS — Dashboard JavaScript
   ========================================= */

/* ---- Utility ---- */
const qs  = (sel, ctx = document) => ctx.querySelector(sel);
const qsa = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ============================================================
   1. COUNTER ANIMATION — Hero stats
   ============================================================ */
function animateCounter(el, target, duration = 1600) {
  const start = performance.now();
  const step = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function initCounters() {
  qsa('.stat-num').forEach((el) => {
    const target = parseInt(el.dataset.target, 10);
    animateCounter(el, target, 1800);
  });
}

/* ============================================================
   2. PROGRESS BARS — Favorites & Players
   ============================================================ */
function animateBar(el, targetPct, delay = 0) {
  setTimeout(() => {
    el.style.width = targetPct + '%';
  }, delay);
}

function initBars() {
  // Favorite meter fills
  qsa('.meter-fill').forEach((el, i) => {
    const w = el.dataset.width;
    animateBar(el, w, 400 + i * 120);
  });

  // Player impact bars
  qsa('.player-bar-fill').forEach((el, i) => {
    const w = el.dataset.width;
    animateBar(el, w, 600 + i * 100);
  });

  // Chart bars
  qsa('.chart-bar-fill').forEach((el, i) => {
    const raw = parseInt(el.dataset.width, 10);
    // Scale: max team is 28%, bars go up to ~90% of track for 28%
    const scaled = (raw / 28) * 88;
    animateBar(el, scaled, 300 + i * 180);
  });
}

/* ============================================================
   3. PERCENTAGE COUNTER inside meter labels
   ============================================================ */
function animatePct(el, target, delay = 0) {
  setTimeout(() => {
    const dur = 1400;
    const start = performance.now();
    const step = (now) => {
      const elapsed = now - start;
      const p = Math.min(elapsed / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(e * target) + '%';
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, delay);
}

function initPctCounters() {
  qsa('.meter-pct').forEach((el, i) => {
    const target = parseInt(el.dataset.pct, 10);
    animatePct(el, target, 400 + i * 120);
  });
}

/* ============================================================
   4. SVG RING ANIMATIONS
   ============================================================ */
function initRings() {
  // Circumference = 2 * π * r = 2 * π * 32 ≈ 201
  const CIRCUM = 201;

  qsa('.ring-fill').forEach((el, i) => {
    const dash = parseInt(el.dataset.dash, 10);
    const offset = CIRCUM - dash;
    setTimeout(() => {
      el.style.strokeDashoffset = offset;
    }, 600 + i * 160);
  });
}

/* ============================================================
   5. SCROLL REVEAL — fade-up on sections / cards
   ============================================================ */
function initScrollReveal() {
  const targets = qsa(
    '.fav-card, .player-card, .probs-chart-panel, .probs-table-panel, .probs-rings-panel, .section-header'
  );

  targets.forEach((el) => el.classList.add('fade-up'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ============================================================
   6. NAVBAR — active link on scroll
   ============================================================ */
function initNavActiveScroll() {
  const links   = qsa('.nav-link');
  const sections = qsa('section[id]');

  const setActive = (id) => {
    links.forEach((l) => {
      l.classList.toggle('active', l.getAttribute('href') === '#' + id);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach((s) => observer.observe(s));
}

/* ============================================================
   7. PLAYER CARD HOVER SPARKLE EFFECT
   ============================================================ */
function initCardSparkle() {
  qsa('.player-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top)  / rect.height) * 100;
      card.style.background = `
        radial-gradient(circle at ${x}% ${y}%, rgba(212,175,55,0.06) 0%, var(--bg-card) 55%)
      `;
    });

    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });
}

/* ============================================================
   8. FAVORITE CARD TILT EFFECT
   ============================================================ */
function initCardTilt() {
  qsa('.fav-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width  / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width  / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      const rotX = -dy * 4;
      const rotY =  dx * 4;
      card.style.transform =
        `translateY(-3px) perspective(700px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.4s ease';
      setTimeout(() => { card.style.transition = ''; }, 400);
    });
  });
}

/* ============================================================
   9. LIVE BADGE — flicker timestamp
   ============================================================ */
function initLiveBadge() {
  // Cosmetic: subtly update timestamp every ~30s to feel alive
  const badge = qs('.nav-badge');
  if (!badge) return;

  const labels = ['EN VIVO', 'ACTUALIZANDO', 'EN VIVO', 'EN VIVO'];
  let idx = 0;

  setInterval(() => {
    idx = (idx + 1) % labels.length;
    const span = badge.querySelectorAll('span')[1];
    if (span) {
      span.style.opacity = '0';
      setTimeout(() => {
        span.textContent = labels[idx];
        span.style.opacity = '1';
      }, 250);
    }
  }, 8000);
}

/* ============================================================
   10. GLOWING BORDER PULSE on featured card
   ============================================================ */
function initFeaturedGlow() {
  const card = qs('.fav-featured');
  if (!card) return;

  let glowing = false;
  let frame;

  const pulse = (t) => {
    const intensity = 0.15 + 0.1 * Math.sin(t / 1200);
    card.style.boxShadow = `0 0 40px rgba(212,175,55,${intensity}), 0 8px 40px rgba(0,0,0,0.5)`;
    frame = requestAnimationFrame(pulse);
  };

  card.addEventListener('mouseenter', () => {
    if (!glowing) { glowing = true; frame = requestAnimationFrame(pulse); }
  });

  card.addEventListener('mouseleave', () => {
    glowing = false;
    cancelAnimationFrame(frame);
    card.style.boxShadow = '';
  });
}

/* ============================================================
   11. STAGGERED CARD ENTRANCE DELAYS
   ============================================================ */
function initStaggerDelays() {
  qsa('.fav-card').forEach((el, i) => {
    el.style.transitionDelay = `${i * 80}ms`;
  });

  qsa('.player-card').forEach((el, i) => {
    el.style.transitionDelay = `${i * 70}ms`;
  });
}

/* ============================================================
   12. CHART ROW HOVER highlight
   ============================================================ */
function initChartRowHover() {
  qsa('.chart-row').forEach((row) => {
    row.addEventListener('mouseenter', () => {
      row.style.background = 'rgba(255,255,255,0.025)';
      row.style.borderRadius = '8px';
    });
    row.addEventListener('mouseleave', () => {
      row.style.background = '';
    });
  });
}

/* ============================================================
   INIT — wait for DOM
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();      // Fade-up on scroll
  initStaggerDelays();     // Stagger delay setup

  // Small delay lets CSS transitions register
  requestAnimationFrame(() => {
    setTimeout(() => {
      initCounters();        // Hero number counters
      initBars();            // Progress bar animations
      initPctCounters();     // % counters in cards
      initRings();           // SVG ring charts
    }, 300);
  });

  initNavActiveScroll();   // Active nav on scroll
  initCardSparkle();       // Player card glow on mouse
  initCardTilt();          // Fav card tilt on mouse
  initLiveBadge();         // Live badge flicker
  initFeaturedGlow();      // Featured card pulse glow
  initChartRowHover();     // Chart row hover highlight
});
