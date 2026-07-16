  function toggleMenu() { document.getElementById('mobileNav').classList.toggle('open'); }
  function closeMenu() { document.getElementById('mobileNav').classList.remove('open'); }
  const heroVideo = document.querySelector('.hero-bg');
  if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.defaultMuted = true;
    heroVideo.playsInline = true;
    heroVideo.preload = 'auto';

    const playHeroVideo = () => {
      const playAttempt = heroVideo.play();
      if (playAttempt && typeof playAttempt.catch === 'function') {
        playAttempt.catch(() => {});
      }
    };

    if (heroVideo.readyState >= 2) {
      playHeroVideo();
    } else {
      heroVideo.addEventListener('canplay', playHeroVideo, { once: true });
      heroVideo.load();
    }

    window.addEventListener('load', playHeroVideo, { once: true });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && heroVideo.paused) playHeroVideo();
    });
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('visible'), i * 80); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => { document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active'); });
  });
  document.querySelectorAll('.menu-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active')); tab.classList.add('active');
      const cat = tab.dataset.cat;
      document.querySelectorAll('.menu-category').forEach(panel => panel.classList.remove('active'));
      const target = document.getElementById('cat-' + cat);
      if (target) { target.classList.add('active'); target.style.animation = 'none'; target.offsetHeight; target.style.animation = ''; }
    });
  });
  function submitBooking(button) {
    const form = button ? button.closest('.booking-form-wrap') : document.querySelector('.booking-form-wrap');
    const name = form.querySelector('input[type="text"]')?.value.trim();
    const phone = form.querySelector('input[type="tel"]')?.value.trim();
    const bookingType = form.querySelector('select')?.value.trim();
    const guests = form.querySelector('input[type="number"]')?.value.trim();
    const date = form.querySelector('input[type="date"]')?.value.trim();
    const time = form.querySelector('input[type="time"]')?.value.trim();
    const message = form.querySelector('textarea')?.value.trim();

    if (!name || !phone) {
      alert('Please enter your name and phone number.');
      return;
    }

    const lines = [
      `Hi Sankpal Cafe! My name is ${name}.`,
      `Phone: ${phone}`,
      bookingType ? `Booking type: ${bookingType}` : '',
      guests ? `Guest count: ${guests}` : '',
      date ? `Preferred date: ${date}` : '',
      time ? `Preferred time: ${time}` : '',
      message ? `Message: ${message}` : '',
      'Please confirm availability.'
    ].filter(Boolean);
    const msg = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/916363333749?text=${msg}`, '_blank');
  }
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 80) { nav.style.height = '62px'; } else { nav.style.height = '72px'; }
  });
/*
  reviews-marquee.js
  ------------------
  Reads .row1 and .row2 cards from .reviews-grid,
  groups them into scrolling marquee rows,
  and duplicates them for a seamless infinite loop.

  No changes to your HTML needed.
  Include this script at the bottom of your <body>.
*/

(function () {
  const grid = document.querySelector('.reviews-grid');
  if (!grid) return;

  /* Collect cards by row class */
  const row1Cards = Array.from(grid.querySelectorAll('.review-card.row1'));
  const row2Cards = Array.from(grid.querySelectorAll('.review-card.row2'));

  /* Remove all existing children from the grid */
  grid.innerHTML = '';

  /* Build a marquee row element */
  function buildMarqueeRow(cards, direction) {
    const row = document.createElement('div');
    row.className = 'marquee-row ' + direction;

    const track = document.createElement('div');
    track.className = 'marquee-track';

    /* Add original cards + clones for seamless loop */
    const allCards = [...cards, ...cards.map(c => c.cloneNode(true))];
    allCards.forEach(card => track.appendChild(card));

    row.appendChild(track);
    return row;
  }

  /* Append both rows */
  grid.appendChild(buildMarqueeRow(row1Cards, 'scroll-left'));
  grid.appendChild(buildMarqueeRow(row2Cards, 'scroll-right'));
})();
