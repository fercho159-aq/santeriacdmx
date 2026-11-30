/* Ile Ona Ire — Templo Nocturno · hero interactions */

/* ---------- 1. Entrada de letras del título (stagger) ---------- */
const chars = document.querySelectorAll('.hero__title .char');
chars.forEach((ch, i) => {
  ch.style.animationDelay = (0.55 + i * 0.09) + 's';
  ch.classList.add('in');
});

/* ---------- 2. Nav scrolled state ---------- */
const nav = document.querySelector('.nav');
const onScroll = () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- 3. Parallax sutil en video + título ---------- */
const heroMedia = document.querySelector('.hero__media');
const heroInner = document.querySelector('.hero__inner');
const heroScroll = document.querySelector('.hero__scroll');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y < window.innerHeight) {
    if (heroMedia) heroMedia.style.transform = `translateY(${y * 0.35}px)`;
    if (heroInner) {
      heroInner.style.transform = `translateY(${y * 0.15}px)`;
      heroInner.style.opacity = Math.max(0, 1 - y / (window.innerHeight * 0.75));
    }
    if (heroScroll) heroScroll.style.opacity = Math.max(0, 1 - y / 240);
  }
}, { passive: true });

/* ---------- 4. Cursor mágico — tracking del botón primary ---------- */
document.querySelectorAll('.btn-primary').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const r = btn.getBoundingClientRect();
    btn.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
    btn.style.setProperty('--my', ((e.clientY - r.top)  / r.height * 100) + '%');
  });
});

/* ---------- 5. Humo de incienso — canvas particles ---------- */
const canvas = document.getElementById('smoke');
if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const ctx = canvas.getContext('2d');
  let w, h, dpr;
  const particles = [];
  const COUNT = window.innerWidth < 760 ? 14 : 28;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.width  = window.innerWidth * dpr;
    h = canvas.height = window.innerHeight * dpr;
    canvas.style.width  = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
  };
  resize();
  window.addEventListener('resize', resize);

  class Smoke {
    constructor() { this.reset(true); }
    reset(initial = false) {
      this.x = (Math.random() * 0.6 + 0.2) * w;
      this.y = initial ? Math.random() * h : h + 40 * dpr;
      this.r = (40 + Math.random() * 80) * dpr;
      this.vx = (Math.random() - 0.5) * 0.15 * dpr;
      this.vy = -(0.25 + Math.random() * 0.45) * dpr;
      this.life = 0;
      this.maxLife = 400 + Math.random() * 400;
      this.hue = 28 + Math.random() * 12;
    }
    step() {
      this.x += this.vx;
      this.y += this.vy;
      this.r += 0.12 * dpr;
      this.life++;
      if (this.life > this.maxLife || this.y + this.r < -50) this.reset();
    }
    draw() {
      const t = this.life / this.maxLife;
      const alpha = Math.sin(t * Math.PI) * 0.22;
      const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r);
      g.addColorStop(0,   `hsla(${this.hue}, 30%, 60%, ${alpha})`);
      g.addColorStop(0.5, `hsla(${this.hue}, 20%, 40%, ${alpha * 0.4})`);
      g.addColorStop(1,   `hsla(${this.hue}, 10%, 20%, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  for (let i = 0; i < COUNT; i++) particles.push(new Smoke());

  const tick = () => {
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => { p.step(); p.draw(); });
    requestAnimationFrame(tick);
  };
  tick();
}

/* ---------- 6. Audio toggle (placeholder — sin archivo real todavía) ---------- */
const audioBtn = document.getElementById('audioToggle');
let drumAudio = null;
audioBtn?.addEventListener('click', () => {
  audioBtn.classList.toggle('is-on');
  if (!drumAudio) {
    // placeholder: aquí irá el loop de tambor cuando lo tengamos
    console.log('[audio] loop de tambor pendiente — añadir archivo /audio/tambor-loop.mp3');
  } else {
    drumAudio.paused ? drumAudio.play() : drumAudio.pause();
  }
});

/* ---------- 7. Pausar video si está fuera del viewport (perf) ---------- */
const heroVideo = document.getElementById('heroVideo');
if (heroVideo && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) heroVideo.play().catch(() => {});
      else heroVideo.pause();
    });
  }, { threshold: 0.1 });
  io.observe(heroVideo);
}
