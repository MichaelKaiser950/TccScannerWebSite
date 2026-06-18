const canvas = document.getElementById('radar-canvas');
const ctx = canvas.getContext('2d');
let angle = 0;

function resizeCanvas() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function drawRadar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const radius = Math.min(cx, cy) * 0.8;

  ctx.strokeStyle = 'rgba(6, 182, 212, 0.1)';
  ctx.lineWidth = 1;

  for (let i = 1; i <= 4; i++) {
    ctx.beginPath();
    ctx.arc(cx, cy, radius * (i / 4), 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.moveTo(cx, cy - radius);
  ctx.lineTo(cx, cy + radius);
  ctx.moveTo(cx - radius, cy);
  ctx.lineTo(cx + radius, cy);
  ctx.stroke();

  const gradient = ctx.createConicGradient(angle, cx, cy);
  gradient.addColorStop(0, 'rgba(6, 182, 212, 0)');
  gradient.addColorStop(0.8, 'rgba(6, 182, 212, 0.05)');
  gradient.addColorStop(1, 'rgba(6, 182, 212, 0.4)');

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.arc(cx, cy, radius, angle, angle + Math.PI / 2);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(cx, cy);
  const lx = cx + Math.cos(angle + Math.PI / 2) * radius;
  const ly = cy + Math.sin(angle + Math.PI / 2) * radius;
  ctx.lineTo(lx, ly);
  ctx.strokeStyle = 'rgba(6, 182, 212, 0.8)';
  ctx.stroke();

  angle += 0.02;
  requestAnimationFrame(drawRadar);
}

drawRadar();

const header = document.getElementById('site-header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobile-nav');
const mobileLinks = mobileNav.querySelectorAll('a');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open');
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
  });
});

const revealElements = document.querySelectorAll('[data-reveal]');
const terminalBody = document.getElementById('terminal-body');
let terminalAnimated = false;

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      
      if (entry.target.classList.contains('product-terminal') && !terminalAnimated) {
        terminalAnimated = true;
        const lines = terminalBody.querySelectorAll('.terminal-line');
        lines.forEach((line, index) => {
          setTimeout(() => {
            line.classList.add('visible');
          }, index * 600);
        });
      }
      
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealElements.forEach(el => revealObserver.observe(el));

const form = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let isValid = true;
  
  const fields = [
    { id: 'name', type: 'text' },
    { id: 'phone', type: 'text' },
    { id: 'email', type: 'email' },
    { id: 'reason', type: 'select' }
  ];

  fields.forEach(field => {
    const input = document.getElementById(field.id);
    const formGroup = input.closest('.form-group');
    let fieldValid = true;

    if (!input.value.trim()) {
      fieldValid = false;
    } else if (field.type === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      fieldValid = emailRegex.test(input.value);
    }

    if (!fieldValid) {
      formGroup.classList.add('has-error');
      input.classList.add('error');
      isValid = false;
    } else {
      formGroup.classList.remove('has-error');
      input.classList.remove('error');
    }
  });

  if (isValid) {
    formSuccess.classList.add('visible');
    form.reset();
    setTimeout(() => {
      formSuccess.classList.remove('visible');
    }, 5000);
  }
});

form.querySelectorAll('input, select').forEach(input => {
  input.addEventListener('input', () => {
    input.closest('.form-group').classList.remove('has-error');
    input.classList.remove('error');
  });
});