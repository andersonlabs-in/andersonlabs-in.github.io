/**
 * Anderson Labs - Interactive Application Engine
 * AI Education for a Brighter Tomorrow
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initCurrentYear();
  initConfetti();
});

/* ===================================================================
   Mobile Navigation
   =================================================================== */
function initMobileNav() {
  const toggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
    });

    // Close menu when clicking link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
      });
    });
  }
}

function initCurrentYear() {
  const el = document.getElementById('current-year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ===================================================================
   Curriculum Track Switcher
   =================================================================== */
function switchTrack(trackId) {
  // Update buttons
  document.querySelectorAll('.track-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-track') === trackId);
  });

  // Update panels
  document.querySelectorAll('.track-content-panel').forEach(panel => {
    panel.classList.toggle('active', panel.id === trackId);
  });
}

/* ===================================================================
   Interactive AI Playground (Vision, Prompt, Sentiment)
   =================================================================== */
function switchPlaygroundTab(tabId) {
  document.querySelectorAll('.playground-tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
  });

  document.querySelectorAll('.demo-tab-panel').forEach(panel => {
    panel.classList.toggle('active', panel.id === tabId);
  });
}

// Vision Classifier Model Simulation
const VISION_DATA = {
  robot: {
    emoji: '🤖',
    top: 'Robot Toy Model',
    desc: 'Features identified: Metallic rectangular chassis, optical sensor eye, joint mechanics',
    labels: ['Robot Toy', 'Mechanical Part', 'Electronics'],
    scores: ['98.4%', '1.2%', '0.4%'],
    bars: [98.4, 1.2, 0.4]
  },
  laptop: {
    emoji: '💻',
    top: 'Portable Computer / Laptop',
    desc: 'Features identified: QWERTY keyboard matrix, aspect ratio 16:10 display, trackpad',
    labels: ['Laptop Computer', 'Notebook', 'Screen Monitor'],
    scores: ['99.1%', '0.6%', '0.3%'],
    bars: [99.1, 0.6, 0.3]
  },
  book: {
    emoji: '📖',
    top: 'Hardcover Educational Book',
    desc: 'Features identified: Bound spine, printed typography, paper page texture',
    labels: ['Book / Textbook', 'Notebook', 'Document'],
    scores: ['96.7%', '2.5%', '0.8%'],
    bars: [96.7, 2.5, 0.8]
  },
  rocket: {
    emoji: '🚀',
    top: 'Space Rocket Model',
    desc: 'Features identified: Aerodynamic cone, booster thrusters, propulsion fins',
    labels: ['Model Rocket', 'Space Vehicle', 'Aircraft Toy'],
    scores: ['97.8%', '1.8%', '0.4%'],
    bars: [97.8, 1.8, 0.4]
  },
  apple: {
    emoji: '🍎',
    top: 'Red Delicious Apple',
    desc: 'Features identified: Spherical organic silhouette, stem indent, red pigment gradient',
    labels: ['Fresh Apple', 'Fruit Produce', 'Sphere Object'],
    scores: ['99.4%', '0.4%', '0.2%'],
    bars: [99.4, 0.4, 0.2]
  },
  telescope: {
    emoji: '🔭',
    top: 'Astronomical Refractor Telescope',
    desc: 'Features identified: Cylindrical optical tube, tripod mount, ocular eyepiece',
    labels: ['Telescope', 'Optical Lens', 'Tripod Stand'],
    scores: ['95.3%', '3.8%', '0.9%'],
    bars: [95.3, 3.8, 0.9]
  }
};

function classifyObject(key) {
  // Update button selection
  document.querySelectorAll('.vision-item-btn').forEach(btn => {
    btn.classList.remove('selected');
  });
  if (event && event.currentTarget) {
    event.currentTarget.classList.add('selected');
  }

  const data = VISION_DATA[key];
  if (!data) return;

  const emojiEl = document.getElementById('vision-selected-emoji');
  const titleEl = document.getElementById('vision-top-prediction');
  const descEl = document.getElementById('vision-top-desc');

  if (emojiEl) emojiEl.textContent = data.emoji;
  if (titleEl) titleEl.textContent = data.top;
  if (descEl) descEl.textContent = data.desc;

  for (let i = 1; i <= 3; i++) {
    const lbl = document.getElementById(`label-${i}`);
    const scr = document.getElementById(`score-${i}`);
    const bar = document.getElementById(`bar-${i}`);

    if (lbl) lbl.textContent = data.labels[i - 1];
    if (scr) scr.textContent = data.scores[i - 1];
    if (bar) bar.style.width = data.bars[i - 1] + '%';
  }
}

// Prompt Studio Simulation
const PROMPT_DATABASE = {
  'Write a poem about a Mars Rover coding in Python': `Across the red Martian dunes so vast,
I debug my wheels from the sandy blast.
import curiosity as dream
while True: solar_power.stream()
Exploring the stars with Python code,
Making tomorrow a brighter road! 🌟`,

  'Explain gravity to an 8-year-old like an astronaut': `Imagine Earth is like a giant, super-friendly magnet wrapped in fluffy blue air! 
Even when you leap as high as you can on a trampoline, Earth gently hugs you back down. 
In my spaceship orbiting up high, we float because we're doing a perpetual free-fall around that hug! 🛸`,

  'Design an eco-friendly drone that plants tree seeds': `PROJECT SEEDCOPTER 🚁🌱
1. Biodegradable bamboo frame powered by lightweight solar-film wings.
2. AI Computer Vision identifies moist, nutrient-rich soil patches.
3. Pneumatic dispenser shoots clay seed-balls containing native oak & pine seeds.
4. Autonomous return-to-base docking for overnight recharging.`
};

function setPromptExample(text) {
  const input = document.getElementById('user-prompt-input');
  if (input) {
    input.value = text;
    simulatePromptGeneration();
  }
}

function simulatePromptGeneration() {
  const input = document.getElementById('user-prompt-input');
  const outputEl = document.getElementById('prompt-output-text');
  if (!input || !outputEl) return;

  const val = input.value.trim();
  outputEl.innerHTML = '<em>Generating AI output with kid-safe parameters...</em>';

  setTimeout(() => {
    if (PROMPT_DATABASE[val]) {
      outputEl.innerHTML = PROMPT_DATABASE[val].replace(/\n/g, '<br>');
    } else {
      outputEl.innerHTML = `<strong>AI Insight for: "${escapeHtml(val)}"</strong><br>
Structured response generated in 42ms.<br>
Key concepts parsed: [creative_intent, age_appropriate_language, safety_filter_passed].<br>
Anderson Labs students learn how prompt architecture powers modern software and creative tools! ✨`;
    }
  }, 350);
}

// Sentiment Engine Simulation
function analyzeSentiment() {
  const input = document.getElementById('sentiment-input');
  if (!input) return;

  const text = input.value.toLowerCase();
  const sadEl = document.getElementById('sentiment-sad');
  const neutralEl = document.getElementById('sentiment-neutral');
  const happyEl = document.getElementById('sentiment-happy');
  const explanation = document.getElementById('sentiment-explanation');

  const positiveWords = ['love', 'happy', 'great', 'awesome', 'robot', 'ai', 'built', 'fun', 'super', 'enjoy', 'best', 'cool', 'amazing'];
  const negativeWords = ['bad', 'hate', 'sad', 'angry', 'boring', 'hard', 'broken', 'error', 'bug', 'fail', 'terrible', 'worst'];

  let posCount = 0;
  let negCount = 0;

  positiveWords.forEach(w => { if (text.includes(w)) posCount++; });
  negativeWords.forEach(w => { if (text.includes(w)) negCount++; });

  if (sadEl) sadEl.classList.remove('active');
  if (neutralEl) neutralEl.classList.remove('active');
  if (happyEl) happyEl.classList.remove('active');

  if (posCount > negCount) {
    if (happyEl) happyEl.classList.add('active');
    if (explanation) {
      explanation.innerHTML = `Identified positive emotional tokens: <span style="color: var(--accent-emerald); font-weight: 800;">positive intent</span> (High confidence ~96%).`;
    }
  } else if (negCount > posCount) {
    if (sadEl) sadEl.classList.add('active');
    if (explanation) {
      explanation.innerHTML = `Identified negative or frustration tokens: <span style="color: var(--accent-coral); font-weight: 800;">constructive challenge</span>.`;
    }
  } else {
    if (neutralEl) neutralEl.classList.add('active');
    if (explanation) {
      explanation.innerHTML = `Balanced or informational statement. Neural sentiment: <span style="color: var(--color-slate-600); font-weight: 800;">Neutral / Objective</span>.`;
    }
  }
}

/* ===================================================================
   Child Path Recommender Quiz
   =================================================================== */
const quizState = {
  grade: null,
  exp: null,
  passion: null
};

function selectQuizAnswer(questionKey, answerValue) {
  quizState[questionKey] = answerValue;

  const bar = document.getElementById('quiz-progress');

  if (questionKey === 'grade') {
    document.getElementById('quiz-step-1').classList.remove('active');
    document.getElementById('quiz-step-2').classList.add('active');
    if (bar) bar.style.width = '66%';
  } else if (questionKey === 'exp') {
    document.getElementById('quiz-step-2').classList.remove('active');
    document.getElementById('quiz-step-3').classList.add('active');
    if (bar) bar.style.width = '100%';
  } else if (questionKey === 'passion') {
    document.getElementById('quiz-step-3').classList.remove('active');
    showQuizResult();
  }
}

function showQuizResult() {
  const resultStep = document.getElementById('quiz-result');
  const titleEl = document.getElementById('quiz-recommended-track');
  const descEl = document.getElementById('quiz-recommended-desc');

  let trackName = 'AI Builders Track (Grades 6–8)';
  let descText = 'A great blend of Python programming, Computer Vision, and hands-on mini AI applications!';

  if (quizState.grade === 'Grades 3–5') {
    trackName = '🌱 AI Explorers Track (Grades 3 to 5)';
    descText = `Perfect for ${quizState.grade}! We will guide them through intuitive visual logic, Scratch AI blocks, Teachable Machine, and creative AI storytelling matched with their interest in ${quizState.passion || 'tech'}.`;
  } else if (quizState.grade === 'Grades 9–12') {
    trackName = '🚀 AI Innovators Track (Grades 9 to 12)';
    descText = `Tailored for high-schoolers! Comprehensive Python data science, neural networks, Kaggle competitions, and college portfolio projects centered around ${quizState.passion || 'real-world applications'}.`;
  } else {
    trackName = '⚡ AI Builders Track (Grades 6 to 8)';
    descText = `Ideal for middle-schoolers! Moving from block logic into real Python coding, OpenCV webcam gesture controllers, and building customized chatbots based on ${quizState.passion || 'gaming'}.`;
  }

  if (titleEl) titleEl.textContent = trackName;
  if (descEl) descEl.textContent = descText;
  if (resultStep) resultStep.classList.add('active');

  // Trigger celebration confetti
  triggerConfettiBurst();
}

function resetQuiz() {
  quizState.grade = null;
  quizState.exp = null;
  quizState.passion = null;

  const bar = document.getElementById('quiz-progress');
  if (bar) bar.style.width = '33%';

  document.querySelectorAll('.quiz-step').forEach(s => s.classList.remove('active'));
  document.getElementById('quiz-step-1').classList.add('active');
}

function openTrialModalFromQuiz() {
  let gradePreset = 'Grade 6';
  if (quizState.grade === 'Grades 3–5') gradePreset = 'Grade 4';
  if (quizState.grade === 'Grades 9–12') gradePreset = 'Grade 10';

  openTrialModal(gradePreset);
}

/* ===================================================================
   Modals Management
   =================================================================== */
function openTrialModal(gradePreference = '') {
  const modal = document.getElementById('trial-modal-overlay');
  const gradeSelect = document.getElementById('trial-grade');

  // Reset modal state
  document.getElementById('trial-form-container').style.display = 'block';
  document.getElementById('trial-success-container').style.display = 'none';

  if (gradeSelect && gradePreference) {
    for (let opt of gradeSelect.options) {
      if (opt.value.includes(gradePreference) || gradePreference.includes(opt.value)) {
        gradeSelect.value = opt.value;
        break;
      }
    }
  }

  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeTrialModal() {
  const modal = document.getElementById('trial-modal-overlay');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

function openPosterModal() {
  const modal = document.getElementById('poster-modal-overlay');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closePosterModal() {
  const modal = document.getElementById('poster-modal-overlay');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

/* ===================================================================
   Founder & Ecosystem Gallery Lightbox + Filter
   =================================================================== */
function openGalleryLightbox(src, title, caption) {
  const modal = document.getElementById('gallery-lightbox-overlay');
  const imgEl = document.getElementById('lightbox-img');
  const titleEl = document.getElementById('lightbox-title');
  const captionEl = document.getElementById('lightbox-caption');

  if (imgEl) {
    imgEl.src = src;
    imgEl.alt = title || 'Anderson Labs photo';
  }
  if (titleEl) titleEl.textContent = title || '';
  if (captionEl) captionEl.textContent = caption || '';

  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeGalleryLightbox() {
  const modal = document.getElementById('gallery-lightbox-overlay');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

function filterEcosystem(category, btnEl) {
  document.querySelectorAll('.journey-filter-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  if (btnEl) btnEl.classList.add('active');

  document.querySelectorAll('#ecosystem-grid .gallery-photo-card').forEach(card => {
    const cardCat = card.getAttribute('data-category');
    if (category === 'all' || cardCat === category) {
      card.classList.remove('hidden-card');
    } else {
      card.classList.add('hidden-card');
    }
  });
}

// Close modals when clicking backdrop
window.addEventListener('click', (e) => {
  const trialModal = document.getElementById('trial-modal-overlay');
  const posterModal = document.getElementById('poster-modal-overlay');
  const lightboxModal = document.getElementById('gallery-lightbox-overlay');

  if (e.target === trialModal) closeTrialModal();
  if (e.target === posterModal) closePosterModal();
  if (e.target === lightboxModal) closeGalleryLightbox();
});

// Close modals with Escape key
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeTrialModal();
    closePosterModal();
    closeGalleryLightbox();
  }
});

/* ===================================================================
   Trial Booking Form Submission
   =================================================================== */
function handleTrialSubmit(e) {
  e.preventDefault();

  const parentName = document.getElementById('trial-parent-name').value.trim();
  const childName = document.getElementById('trial-child-name').value.trim();
  const phone = document.getElementById('trial-phone').value.trim();
  const email = document.getElementById('trial-email').value.trim();
  const grade = document.getElementById('trial-grade').value;
  const slot = document.getElementById('trial-preferred-slot').value;

  const booking = {
    parentName,
    childName,
    phone,
    email,
    grade,
    slot,
    bookedAt: new Date().toISOString()
  };

  // Save to localStorage
  try {
    const existing = JSON.parse(localStorage.getItem('anderson_labs_bookings') || '[]');
    existing.push(booking);
    localStorage.setItem('anderson_labs_bookings', JSON.stringify(existing));
  } catch (err) {
    console.error('Local storage save error', err);
  }

  // Populate ticket
  const ticket = document.getElementById('trial-ticket-details');
  if (ticket) {
    ticket.innerHTML = `
      <div style="font-weight: 800; color: var(--brand-navy); margin-bottom: 6px;">🎟️ Booking Pass: #AL-${Math.floor(100000 + Math.random() * 900000)}</div>
      <div style="font-size: 0.9rem; color: var(--color-slate-700); line-height: 1.5;">
        <strong>Student:</strong> ${escapeHtml(childName)} (${escapeHtml(grade)})<br>
        <strong>Parent:</strong> ${escapeHtml(parentName)} (${escapeHtml(phone)})<br>
        <strong>Reserved Slot:</strong> ${escapeHtml(slot)}<br>
        <strong>Session Format:</strong> 1:1 Live Online Interactive (Google Meet link dispatched via WhatsApp)
      </div>
    `;
  }

  // Update WhatsApp direct confirmation link
  const waBtn = document.getElementById('trial-whatsapp-share-btn');
  if (waBtn) {
    const waText = encodeURIComponent(`Hi Anderson Labs! I just reserved a free AI trial class for ${childName} (${grade}) for slot ${slot}. Please send the meeting invite.`);
    waBtn.href = `https://wa.me/919644853833?text=${waText}`;
  }

  // Transition UI
  document.getElementById('trial-form-container').style.display = 'none';
  document.getElementById('trial-success-container').style.display = 'block';

  // Trigger celebration
  triggerConfettiBurst();
  showToast(`🎉 Trial booked for ${childName}! Check your WhatsApp.`);
}

/* ===================================================================
   Direct Inquiry Form Submission
   =================================================================== */
function handleInquirySubmit(e) {
  e.preventDefault();

  const name = document.getElementById('inq-parent-name').value.trim();
  const phone = document.getElementById('inq-phone').value.trim();
  const email = document.getElementById('inq-email').value.trim();
  const grade = document.getElementById('inq-grade').value;
  const msg = document.getElementById('inq-message').value.trim();

  // Save to localStorage
  try {
    const inquiries = JSON.parse(localStorage.getItem('anderson_labs_inquiries') || '[]');
    inquiries.push({ name, phone, email, grade, msg, time: new Date().toISOString() });
    localStorage.setItem('anderson_labs_inquiries', JSON.stringify(inquiries));
  } catch (err) {
    console.error(err);
  }

  showToast(`Thank you ${name}! Our counselor will reach out at ${phone}.`);
  document.getElementById('inquiry-form').reset();
}

/* ===================================================================
   FAQ Accordions
   =================================================================== */
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isActive = item.classList.contains('active');

  // Close other accordions for neatness
  document.querySelectorAll('.faq-item').forEach(other => {
    if (other !== item) other.classList.remove('active');
  });

  item.classList.toggle('active', !isActive);
}

/* ===================================================================
   Toast Notifications
   =================================================================== */
function showToast(message) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>✨</span><span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

/* ===================================================================
   Confetti Engine
   =================================================================== */
let confettiParticles = [];
let confettiCtx = null;
let confettiAnimId = null;

function initConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;

  confettiCtx = canvas.getContext('2d');
  resizeConfettiCanvas();
  window.addEventListener('resize', resizeConfettiCanvas);
}

function resizeConfettiCanvas() {
  const canvas = document.getElementById('confetti-canvas');
  if (canvas) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
}

function triggerConfettiBurst() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas || !confettiCtx) return;

  resizeConfettiCanvas();
  confettiParticles = [];

  const colors = ['#1A68FA', '#0EA5E9', '#F59E0B', '#10B981', '#8B5CF6', '#F43F5E'];

  for (let i = 0; i < 90; i++) {
    confettiParticles.push({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2 - 80,
      w: Math.random() * 9 + 5,
      h: Math.random() * 5 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 16,
      vy: (Math.random() - 0.7) * 16,
      gravity: 0.35,
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 10,
      opacity: 1
    });
  }

  if (!confettiAnimId) {
    renderConfetti();
  }
}

function renderConfetti() {
  if (!confettiCtx) return;

  const canvas = document.getElementById('confetti-canvas');
  confettiCtx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < confettiParticles.length; i++) {
    const p = confettiParticles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.rotation += p.vRot;
    p.opacity -= 0.009;

    if (p.opacity > 0) {
      confettiCtx.save();
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate((p.rotation * Math.PI) / 180);
      confettiCtx.globalAlpha = Math.max(0, p.opacity);
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      confettiCtx.restore();
    }
  }

  confettiParticles = confettiParticles.filter(p => p.opacity > 0 && p.y < canvas.height + 20);

  if (confettiParticles.length > 0) {
    confettiAnimId = requestAnimationFrame(renderConfetti);
  } else {
    confettiCtx.clearRect(0, 0, canvas.width, canvas.height);
    confettiAnimId = null;
  }
}

/* Helper to prevent XSS in dynamic text */
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/* ===================================================================
   Cohort Application Modal Logic (Small Batches of 10 Students)
   =================================================================== */
function openApplyModal(trackName) {
  const modal = document.getElementById('apply-modal-overlay');
  if (!modal) return;

  const trackSelect = document.getElementById('apply-track');
  if (trackSelect && trackName) {
    if (trackName.includes('Level 3') || trackName.includes('Advanced')) {
      trackSelect.value = 'Level 3: Advanced AI & Real Applications (Grades 10–12 & College)';
    } else if (trackName.includes('Level 2') || trackName.includes('Build & Train')) {
      trackSelect.value = 'Level 2: Build & Train Your Own AI from Scratch (Grades 8–10)';
    } else {
      trackSelect.value = 'Level 1: AI Foundations & Python Logic (Grades 6–8)';
    }
  }

  // Reset view state
  const formWrap = document.getElementById('apply-form-container');
  const successWrap = document.getElementById('apply-success-container');
  if (formWrap) formWrap.style.display = 'block';
  if (successWrap) successWrap.style.display = 'none';

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeApplyModal() {
  const modal = document.getElementById('apply-modal-overlay');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function handleApplySubmit(e) {
  e.preventDefault();

  const name = document.getElementById('apply-student-name').value.trim();
  const grade = document.getElementById('apply-grade').value;
  const phone = document.getElementById('apply-parent-phone').value.trim();
  const email = document.getElementById('apply-email').value.trim();
  const track = document.getElementById('apply-track').value;
  const laptop = document.getElementById('apply-laptop').value;
  const ambition = document.getElementById('apply-ambition').value.trim();

  const applicationId = 'AL-' + Math.floor(100000 + Math.random() * 900000);
  const applicationData = {
    id: applicationId,
    name,
    grade,
    phone,
    email,
    track,
    laptop,
    ambition,
    appliedAt: new Date().toISOString()
  };

  try {
    const existing = JSON.parse(localStorage.getItem('anderson_applications') || '[]');
    existing.push(applicationData);
    localStorage.setItem('anderson_applications', JSON.stringify(existing));
  } catch (err) {
    console.warn('Storage save failed:', err);
  }

  const detailsEl = document.getElementById('apply-summary-details');
  if (detailsEl) {
    detailsEl.innerHTML = `
      <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
        <span style="font-size: 0.85rem; color: var(--color-slate-500);">Application Reference:</span>
        <strong style="color: var(--brand-blue); font-family: monospace;">#${applicationId}</strong>
      </div>
      <div style="font-size: 0.95rem; margin-bottom: 4px;">
        <strong>Applicant:</strong> ${escapeHtml(name)} (${escapeHtml(grade)})
      </div>
      <div style="font-size: 0.95rem; margin-bottom: 4px;">
        <strong>Selected Track:</strong> <span style="color: var(--brand-navy); font-weight: 800;">${escapeHtml(track)}</span>
      </div>
      <div style="font-size: 0.95rem; margin-bottom: 4px;">
        <strong>Batch Size:</strong> 10 Students Only (Focused Mentorship)
      </div>
      <div style="font-size: 0.95rem; margin-bottom: 4px;">
        <strong>Hardware Check:</strong> ${escapeHtml(laptop)}
      </div>
      <div style="font-size: 0.85rem; color: var(--color-slate-600); margin-top: 8px; border-top: 1px solid var(--color-slate-200); padding-top: 8px;">
        Founder Rahul Chouhan will reach out on WhatsApp (+91 ${escapeHtml(phone)}) within 12 hours for an introductory discussion.
      </div>
    `;
  }

  // Pre-fill WhatsApp URL for immediate contact
  const waMsg = encodeURIComponent(
    `Hi Rahul! I have submitted an application for Anderson Labs.\n\n` +
    `• Application ID: #${applicationId}\n` +
    `• Student: ${name} (${grade})\n` +
    `• Track: ${track}\n` +
    `• Batch: 10 Students Only\n` +
    `• Hardware: ${laptop}\n` +
    `I would like to confirm my seat in the upcoming batch!`
  );
  const waBtn = document.getElementById('apply-whatsapp-direct-btn');
  if (waBtn) {
    waBtn.href = `https://wa.me/919644853833?text=${waMsg}`;
  }

  // Hide form, show success
  const formWrap = document.getElementById('apply-form-container');
  const successWrap = document.getElementById('apply-success-container');
  if (formWrap) formWrap.style.display = 'none';
  if (successWrap) successWrap.style.display = 'block';

  fireConfetti();
}
