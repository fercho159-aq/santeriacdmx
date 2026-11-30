/* Ile Ona Ire — Templo Nocturno · scroll interactions */

/* ---------- Year in footer ---------- */
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();

/* ---------- Scroll-triggered reveal ---------- */
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduced) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        // stagger within a container
        const kids = e.target.querySelectorAll(':scope > .reveal');
        kids.forEach((k, i) => setTimeout(() => k.classList.add('in'), i * 120));
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
}

/* ---------- Pause videos outside viewport ---------- */
if ('IntersectionObserver' in window) {
  const vio = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('video').forEach(v => vio.observe(v));
}

/* ---------- Horizontal strip: play video on hover, drag-to-scroll ---------- */
const strip = document.getElementById('videosStrip');
if (strip) {
  let isDown = false, startX, scrollLeft;
  strip.addEventListener('mousedown', (e) => {
    isDown = true;
    strip.classList.add('is-dragging');
    startX = e.pageX - strip.offsetLeft;
    scrollLeft = strip.scrollLeft;
  });
  ['mouseleave', 'mouseup'].forEach(ev => strip.addEventListener(ev, () => {
    isDown = false;
    strip.classList.remove('is-dragging');
  }));
  strip.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - strip.offsetLeft;
    strip.scrollLeft = scrollLeft - (x - startX) * 1.4;
  });

  // Wheel vertical → horizontal
  strip.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      strip.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  }, { passive: false });
}

/* ---------- Parallax ligero en backgrounds de trabajos ---------- */
if (window.gsap && window.ScrollTrigger && !reduced) {
  gsap.registerPlugin(ScrollTrigger);

  document.querySelectorAll('.trabajo__bg img, .trabajo__bg video, .raices__bg').forEach(el => {
    gsap.to(el, {
      yPercent: -12,
      ease: 'none',
      scrollTrigger: {
        trigger: el.closest('.trabajo, .raices__hero'),
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      }
    });
  });

  // Numeros gigantes en trabajos--flip: entran con tilt
  document.querySelectorAll('.num-glyph').forEach(el => {
    gsap.from(el, {
      rotation: -6,
      yPercent: 20,
      opacity: 0,
      duration: 1.4,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
      }
    });
  });

  // Trabajo__num stroke: subida progresiva
  document.querySelectorAll('.trabajo__num').forEach(el => {
    gsap.from(el, {
      yPercent: 30,
      opacity: 0,
      duration: 1.2,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%' }
    });
  });
}

/* ---------- Smooth anchor scroll ---------- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length > 1) {
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 20;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  });
});
