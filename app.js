/**
 * Anderson Labs — Minimalist Interactive Engine & Real In-Browser Mini-AI Trainer
 */

document.addEventListener('DOMContentLoaded', () => {
  initStarfield();
  initMobileNav();
  initCurrentYear();
  initLightboxEvents();
  drawLossChart([]);
});

/* ===================================================================
   Lightweight Deep-Space Starfield (Minimalist & 60fps Mobile Safe)
   =================================================================== */
function initStarfield() {
  const canvas = document.getElementById('starfield-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let stars = [];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = width < 768 ? 55 : 95;
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.25 + 0.3,
      alpha: Math.random() * 0.55 + 0.15,
      speed: Math.random() * 0.12 + 0.03
    }));
  }

  function render() {
    ctx.clearRect(0, 0, width, height);
    for (const s of stars) {
      ctx.fillStyle = `rgba(248, 250, 252, ${s.alpha})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();

      if (!reducedMotion) {
        s.y -= s.speed;
        if (s.y < -2) {
          s.y = height + 2;
          s.x = Math.random() * width;
        }
      }
    }
    if (!reducedMotion) {
      requestAnimationFrame(render);
    }
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });
  render();
}

/* ===================================================================
   Mobile Navigation Drawer
   =================================================================== */
function initMobileNav() {
  const toggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');
  if (!toggle || !navLinks) return;

  const closeMenu = () => {
    navLinks.classList.remove('mobile-open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navLinks.classList.toggle('mobile-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('mobile-open') && !navLinks.contains(e.target) && !toggle.contains(e.target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('mobile-open')) {
      closeMenu();
    }
  });
}

function initCurrentYear() {
  const el = document.getElementById('current-year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ===================================================================
   Real In-Browser Neural Character Language Model (Bigram Softmax SGD)
   Computes genuine gradient descent & cross-entropy loss on user's CPU
   =================================================================== */
let miniModel = null;
let trainingTimer = null;

function createMiniModel(text) {
  const cleanText = text.trim() || 'small learners big dreams.';
  const chars = Array.from(new Set(cleanText.split(''))).sort();
  if (chars.length < 2) {
    chars.push(' ');
  }
  const idx = {};
  chars.forEach((c, i) => { idx[c] = i; });
  const V = chars.length;

  // V x V logit matrix initialized near zero (small random noise)
  const W = new Float64Array(V * V);
  for (let i = 0; i < W.length; i++) {
    W[i] = (Math.random() - 0.5) * 0.1;
  }
  const data = Array.from(cleanText).map(c => idx[c]);
  return { chars, idx, V, W, data };
}

function softmaxRow(W, rowOffset, V) {
  let max = -Infinity;
  for (let j = 0; j < V; j++) {
    if (W[rowOffset + j] > max) max = W[rowOffset + j];
  }
  const probs = new Float64Array(V);
  let sum = 0;
  for (let j = 0; j < V; j++) {
    const e = Math.exp(W[rowOffset + j] - max);
    probs[j] = e;
    sum += e;
  }
  for (let j = 0; j < V; j++) {
    probs[j] /= sum;
  }
  return probs;
}

function trainBatchSteps(model, steps, lr = 0.65) {
  const { V, W, data } = model;
  if (data.length < 2) return 0;

  let lossSum = 0;
  for (let s = 0; s < steps; s++) {
    // Full sequence pass per step for fast smooth convergence
    for (let t = 0; t < data.length - 1; t++) {
      const x = data[t];
      const y = data[t + 1];
      const rowOffset = x * V;
      const probs = softmaxRow(W, rowOffset, V);
      lossSum += -Math.log(Math.max(probs[y], 1e-9));

      // Exact cross-entropy gradient: dL/dz_j = (p_j - 1_{j==y}) / N
      const scale = lr / (data.length - 1);
      for (let j = 0; j < V; j++) {
        const grad = probs[j] - (j === y ? 1 : 0);
        W[rowOffset + j] -= scale * grad;
      }
    }
  }
  return lossSum / (steps * (data.length - 1));
}

function sampleFromMiniModel(model, length = 85) {
  if (!model || model.data.length === 0) return '';
  const { chars, V, W, data } = model;
  let curr = data[0];
  let out = chars[curr];

  for (let i = 0; i < length; i++) {
    const probs = softmaxRow(W, curr * V, V);
    let r = Math.random();
    let next = V - 1;
    for (let j = 0; j < V; j++) {
      r -= probs[j];
      if (r <= 0) {
        next = j;
        break;
      }
    }
    out += chars[next];
    curr = next;
  }
  return out;
}

function drawLossChart(losses) {
  const canvas = document.getElementById('loss-chart-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);

  // Subtle horizontal grid lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 1;
  for (let i = 1; i <= 3; i++) {
    const y = (h / 4) * i;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  if (!losses || losses.length < 2) {
    ctx.fillStyle = '#64748B';
    ctx.font = '12px monospace';
    ctx.fillText('LOSS CURVE READY — CLICK TRAIN TO MEASURE GRADIENT DESCENT', 16, h / 2 + 4);
    return;
  }

  const maxLoss = Math.max(...losses, 0.5);
  const minLoss = Math.min(...losses, 0);
  const span = Math.max(maxLoss - minLoss, 0.1);
  const pad = 16;

  ctx.strokeStyle = '#FFE81F';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  losses.forEach((val, idx) => {
    const x = pad + (idx / (losses.length - 1)) * (w - pad * 2);
    const y = h - pad - ((val - minLoss) / span) * (h - pad * 2);
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();
}

function runLiveMiniTraining() {
  if (trainingTimer) {
    clearInterval(trainingTimer);
    trainingTimer = null;
  }

  const text = document.getElementById('trainer-corpus')?.value || '';
  miniModel = createMiniModel(text);

  const statusEl = document.getElementById('trainer-status');
  const stepEl = document.getElementById('trainer-step');
  const lossEl = document.getElementById('trainer-loss');
  const outEl = document.getElementById('trainer-output');

  const totalSteps = 600;
  const chunk = 25;
  let currentStep = 0;
  const lossHistory = [];

  if (statusEl) statusEl.textContent = 'TRAINING...';

  trainingTimer = setInterval(() => {
    const avgLoss = trainBatchSteps(miniModel, chunk, 0.75);
    currentStep += chunk;
    lossHistory.push(avgLoss);

    if (stepEl) stepEl.textContent = `${currentStep} / ${totalSteps}`;
    if (lossEl) lossEl.textContent = avgLoss.toFixed(3);
    if (outEl) outEl.textContent = sampleFromMiniModel(miniModel, 92);
    drawLossChart(lossHistory);

    if (currentStep >= totalSteps) {
      clearInterval(trainingTimer);
      trainingTimer = null;
      if (statusEl) statusEl.textContent = 'CONVERGED';
    }
  }, 55);
}

function generateMoreSample() {
  const outEl = document.getElementById('trainer-output');
  if (!miniModel) {
    runLiveMiniTraining();
    return;
  }
  if (outEl) {
    outEl.textContent = sampleFromMiniModel(miniModel, 92);
  }
}

/* ===================================================================
   FAQ Accordion
   =================================================================== */
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  if (!item) return;
  const isOpen = item.classList.toggle('open');
  btn.setAttribute('aria-expanded', String(isOpen));
}

/* ===================================================================
   Track Selection & Scroll to Application
   =================================================================== */
function selectTrackAndScroll(trackName) {
  const select = document.getElementById('apply-track');
  if (select) {
    for (let i = 0; i < select.options.length; i++) {
      if (select.options[i].value === trackName) {
        select.selectedIndex = i;
        break;
      }
    }
  }
  const target = document.getElementById('apply');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

/* ===================================================================
   Photo Archive Filtering
   =================================================================== */
function filterArchive(group, btnEl) {
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');

  document.querySelectorAll('#archive-grid .photo-card').forEach(card => {
    const cardGroup = card.getAttribute('data-group');
    card.style.display = (group === 'all' || cardGroup === group) ? 'flex' : 'none';
  });
}

/* ===================================================================
   Lightbox Modal (Poster & Archive Photos)
   =================================================================== */
function openLightbox(src, title, caption) {
  const modal = document.getElementById('lightbox-modal');
  const img = document.getElementById('lightbox-img');
  const titleEl = document.getElementById('lightbox-title');
  const capEl = document.getElementById('lightbox-caption');

  if (!modal || !img) return;
  img.src = src;
  img.alt = title || 'Preview';
  if (titleEl) titleEl.textContent = title || '';
  if (capEl) capEl.textContent = caption || '';

  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function openPosterModal() {
  openLightbox(
    'assets/poster.jpg',
    'Anderson Labs — Official Poster',
    'AI Education for a Brighter Tomorrow • Grades 3 to 12'
  );
}

function closeLightbox() {
  const modal = document.getElementById('lightbox-modal');
  if (!modal) return;
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function initLightboxEvents() {
  const modal = document.getElementById('lightbox-modal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
}

/* ===================================================================
   Application Form -> Direct WhatsApp Message to Rahul Chouhan
   =================================================================== */
function handleApplySubmit(event) {
  event.preventDefault();

  const name = (document.getElementById('apply-name')?.value || '').trim();
  const grade = (document.getElementById('apply-grade')?.value || '').trim();
  const phone = (document.getElementById('apply-phone')?.value || '').trim();
  const email = (document.getElementById('apply-email')?.value || '').trim();
  const track = (document.getElementById('apply-track')?.value || '').trim();
  const notes = (document.getElementById('apply-notes')?.value || '').trim();

  const lines = [
    '*Anderson Labs — Batch Application (10 Students Max)*',
    `Student: ${name}`,
    `Grade / Level: ${grade}`,
    `Track: ${track}`,
    `WhatsApp: ${phone}`,
    `Email: ${email}`
  ];
  if (notes) lines.push(`Interest: ${notes}`);

  const url = `https://wa.me/919644853833?text=${encodeURIComponent(lines.join('\n'))}`;
  window.open(url, '_blank', 'noopener');
}
