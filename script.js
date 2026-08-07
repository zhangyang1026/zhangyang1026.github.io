// ===== INTERSECTION OBSERVER for reveal animations =====
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Also trigger stat bars inside this element
      entry.target.querySelectorAll('.stat-bar').forEach(bar => {
        bar.style.transform = 'scaleX(1)';
      });
      // Also trigger course item lines
      entry.target.querySelectorAll('.course-item').forEach(item => {
        item.classList.add('visible');
      });
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// ===== SMOOTH NAV HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(link => {
        link.style.background = '';
        link.style.color = '';
        link.style.borderColor = '';
        if (link.getAttribute('href') === `#${id}`) {
          link.style.background = 'rgba(201,169,110,0.15)';
          link.style.color = '#9c7c4a';
          link.style.borderColor = 'rgba(201,169,110,0.4)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ===== CURSOR TRAIL (subtle, desktop only) =====
if (window.innerWidth > 768) {
  const trail = [];
  const TRAIL_LENGTH = 8;
  for (let i = 0; i < TRAIL_LENGTH; i++) {
    const dot = document.createElement('div');
    dot.style.cssText = `
      position: fixed; pointer-events: none; z-index: 9999;
      width: ${6 - i * 0.5}px; height: ${6 - i * 0.5}px;
      border-radius: 50%;
      background: rgba(201,169,110,${0.5 - i * 0.06});
      transform: translate(-50%, -50%);
      transition: left ${0.05 + i * 0.02}s ease, top ${0.05 + i * 0.02}s ease;
      will-change: left, top;
    `;
    document.body.appendChild(dot);
    trail.push({ el: dot, x: -100, y: -100 });
  }

  document.addEventListener('mousemove', (e) => {
    trail[0].x = e.clientX;
    trail[0].y = e.clientY;
    trail.forEach((t, i) => {
      t.el.style.left = t.x + 'px';
      t.el.style.top = t.y + 'px';
      if (i < TRAIL_LENGTH - 1) {
        trail[i + 1].x += (t.x - trail[i + 1].x) * 0.4;
        trail[i + 1].y += (t.y - trail[i + 1].y) * 0.4;
      }
    });
  });
}

// ===== BUBBLE hover count interaction =====
document.querySelectorAll('.bubble').forEach(b => {
  let count = 0;
  b.addEventListener('click', () => {
    count++;
    if (count >= 3) {
      b.style.animation = 'none';
      b.style.transform = 'scale(1.1) rotate(-3deg)';
      b.style.background = 'var(--accent)';
      b.style.color = '#fff';
      setTimeout(() => {
        b.style.transform = '';
        b.style.background = '';
        b.style.color = '';
        count = 0;
      }, 800);
    }
  });
});

// ===== HERO scroll parallax =====
const heroBg = document.querySelector('.hero-bg');
window.addEventListener('scroll', () => {
  if (heroBg) {
    const y = window.scrollY;
    heroBg.style.transform = `translateY(${y * 0.3}px)`;
  }
}, { passive: true });

// ===== Number counter animation =====
function animateCounter(el, target, duration = 1200) {
  const start = performance.now();
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(ease * target);
    el.textContent = current;
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  };
  requestAnimationFrame(update);
}

const metricNums = document.querySelectorAll('.metric-num');
const metricObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const rawText = el.textContent;
      const num = parseInt(rawText.replace(/\D/g, ''));
      if (!isNaN(num) && num > 0) {
        const small = el.querySelector('small');
        animateCounter(el, num);
        if (small) {
          setTimeout(() => el.appendChild(small), 100);
        }
      }
      metricObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

metricNums.forEach(el => metricObserver.observe(el));
