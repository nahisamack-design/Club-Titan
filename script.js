// Navbar scroll + menú móvil
const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Animación al hacer scroll (IntersectionObserver)
const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);
revealElements.forEach((el) => observer.observe(el));

// Lightbox para ver fotos en grande
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('[data-lightbox]').forEach((item) => {
  item.addEventListener('click', () => {
    lightboxImg.src = item.dataset.lightbox;
    lightboxCaption.textContent = item.dataset.caption || '';
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

function closeLightbox() {
  lightbox.classList.remove('active');
  lightbox.setAttribute('aria-hidden', 'true');
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

// Partículas sutiles de fondo (chispas rojo/dorado)
const bgCanvas = document.getElementById('bgCanvas');
const bgCtx = bgCanvas.getContext('2d');
let sparks = [];

function resizeBg() {
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeBg);
resizeBg();

for (let i = 0; i < 45; i++) {
  sparks.push({
    x: Math.random() * bgCanvas.width,
    y: Math.random() * bgCanvas.height,
    r: Math.random() * 2.2 + 0.6,
    vy: Math.random() * 0.6 + 0.2,
    color: Math.random() > 0.5 ? 'rgba(225, 29, 46, 0.55)' : 'rgba(245, 185, 66, 0.55)',
  });
}

function animateSparks() {
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
  sparks.forEach((s) => {
    s.y -= s.vy;
    if (s.y < -10) {
      s.y = bgCanvas.height + 10;
      s.x = Math.random() * bgCanvas.width;
    }
    bgCtx.beginPath();
    bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    bgCtx.fillStyle = s.color;
    bgCtx.fill();
  });
  requestAnimationFrame(animateSparks);
}
animateSparks();

// Fuegos artificiales de Feliz Año Nuevo
const fwCanvas = document.getElementById('fireworksCanvas');
const fwCtx = fwCanvas.getContext('2d');
let particles = [];

function resizeFw() {
  fwCanvas.width = window.innerWidth;
  fwCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeFw);
resizeFw();

function launchFirework(x, y) {
  const colors = ['#e11d2e', '#f5b942', '#ffffff', '#ff6b78', '#ffd166'];
  for (let i = 0; i < 55; i++) {
    const angle = (Math.PI * 2 * i) / 55;
    const speed = Math.random() * 5 + 2;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: Math.random() * 0.018 + 0.012,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }
}

document.getElementById('celebrateBtn').addEventListener('click', () => {
  for (let i = 0; i < 6; i++) {
    setTimeout(() => {
      const x = Math.random() * fwCanvas.width * 0.8 + fwCanvas.width * 0.1;
      const y = Math.random() * fwCanvas.height * 0.45 + fwCanvas.height * 0.1;
      launchFirework(x, y);
    }, i * 240);
  }
});

function animateFireworks() {
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
  particles = particles.filter((p) => p.alpha > 0.02);
  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.06;
    p.alpha -= p.decay;
    fwCtx.globalAlpha = p.alpha;
    fwCtx.beginPath();
    fwCtx.arc(p.x, p.y, 3, 0, Math.PI * 2);
    fwCtx.fillStyle = p.color;
    fwCtx.fill();
  });
  fwCtx.globalAlpha = 1;
  requestAnimationFrame(animateFireworks);
}
animateFireworks();