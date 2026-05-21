/* ============================================================
   RESOLVE — script.js
   ============================================================ */
'use strict';

/* ===================== CONSTANTS ===================== */
const QUOTES = [
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Small progress is still progress.", author: "" },
  { text: "Discipline is choosing between what you want now and what you want most.", author: "Abraham Lincoln" },
  { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Every day is a chance to be better than yesterday.", author: "" },
  { text: "Focus on progress, not perfection.", author: "" },
  { text: "What you do every day matters more than what you do once in a while.", author: "Gretchen Rubin" },
  { text: "One resolution. Full focus. Real progress.", author: "Resolve" },
  { text: "Your future self is watching you through your memories.", author: "" },
  { text: "The only person you should try to be better than is who you were yesterday.", author: "" },
];

const CATEGORIES = ['Health', 'Career', 'Learning', 'Relationships', 'Creativity', 'Finance', 'Other'];

const MOCK_FEED = [
  { username: 'sarah_m', name: 'Sarah M.', resolution: 'Run a marathon by December', category: 'Health', progress: 65, streak: 18, days: 42, note: 'Did 8km today, feeling strong! The training plan is really working.', mood: '😊', cheers: 34, avatar: 'SM' },
  { username: 'james_k', name: 'James K.', resolution: 'Read 24 books this year', category: 'Learning', progress: 45, streak: 7, days: 28, note: 'Just finished Atomic Habits. Absolute mind-opener. Starting Deep Work tomorrow.', mood: '🔥', cheers: 21, avatar: 'JK' },
  { username: 'priya_r', name: 'Priya R.', resolution: 'Launch my Etsy shop', category: 'Career', progress: 80, streak: 31, days: 55, note: 'Listed my first 10 products today! First sale within the hour 🎉', mood: '😊', cheers: 47, avatar: 'PR' },
  { username: 'tom_w', name: 'Tom W.', resolution: 'Meditate every morning for 6 months', category: 'Health', progress: 30, streak: 3, days: 14, note: 'Managed 10 mins this morning before the kids woke up. Progress!', mood: '🙂', cheers: 12, avatar: 'TW' },
  { username: 'mei_l', name: 'Mei L.', resolution: 'Reach Spanish B1 level', category: 'Learning', progress: 55, streak: 22, days: 38, note: 'Had my first full conversation in Spanish today! Surreal feeling.', mood: '🔥', cheers: 29, avatar: 'ML' },
  { username: 'alex_b', name: 'Alex B.', resolution: 'Save €10,000 emergency fund', category: 'Finance', progress: 40, streak: 5, days: 21, note: 'Cut dining out to once a week. Saving more than I expected!', mood: '😐', cheers: 8, avatar: 'AB' },
  { username: 'nina_p', name: 'Nina P.', resolution: 'Write my novel — first draft', category: 'Creativity', progress: 25, streak: 12, days: 30, note: '1,200 words today. The story is finally finding its shape.', mood: '😊', cheers: 15, avatar: 'NP' },
  { username: 'omar_h', name: 'Omar H.', resolution: 'Reach a healthy weight of 80kg', category: 'Health', progress: 70, streak: 45, days: 60, note: 'Hit 82kg this morning. So close! Feeling the best I have in years.', mood: '🔥', cheers: 52, avatar: 'OH' },
];

const MOCK_COMPLETED = [
  { username: 'priya_r', name: 'Priya R.', avatar: 'PR', resolution: 'Wake up at 6am every day for 90 days', category: 'Health', completedDate: 'April 15, 2025', cheers: 83 },
  { username: 'james_k', name: 'James K.', avatar: 'JK', resolution: 'Complete freeCodeCamp certification', category: 'Learning', completedDate: 'March 22, 2025', cheers: 61 },
  { username: 'omar_h', name: 'Omar H.', avatar: 'OH', resolution: 'No social media for 30 days', category: 'Other', completedDate: 'May 1, 2025', cheers: 94 },
];

const MOCK_NOTIFS = [
  { id: 1, icon: '🌟', text: 'sarah_m started a new resolution: "Run a marathon by December"', time: '2h ago', read: false },
  { id: 2, icon: '👏', text: 'james_k cheered your latest update!', time: '5h ago', read: false },
  { id: 3, icon: '🎉', text: 'priya_r completed their resolution "Wake up at 6am for 90 days"!', time: '1d ago', read: true },
  { id: 4, icon: '🔥', text: "You're on a 7-day streak! Keep it up!", time: '1d ago', read: true },
  { id: 5, icon: '🎯', text: 'You hit 50% on your resolution! Halfway there!', time: '2d ago', read: true },
  { id: 6, icon: '🤝', text: 'mei_l accepted your buddy request for your current resolution', time: '3d ago', read: true },
];

/* ===================== DB ===================== */
const DB = {
  get: k => { try { return JSON.parse(localStorage.getItem('resolve_' + k)); } catch { return null; } },
  set: (k, v) => localStorage.setItem('resolve_' + k, JSON.stringify(v)),
  del: k => localStorage.removeItem('resolve_' + k),
};

/* ===================== AUTH ===================== */
const Auth = {
  user: () => DB.get('user'),
  isLoggedIn: () => !!DB.get('user'),
  login: (u) => { DB.set('user', u); },
  logout: () => { DB.del('user'); window.location.href = 'index.html'; },
  requireLogin: () => {
    if (!DB.get('user')) { window.location.href = 'auth.html'; return false; }
    return true;
  },
  initials: (name) => name ? name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0,2) : '?',
};

/* ===================== TOAST ===================== */
function showToast(msg, type = 'default', icon = '') {
  const tc = document.getElementById('toast-container');
  if (!tc) return;
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `${icon ? `<span>${icon}</span>` : ''}<span>${msg}</span>`;
  tc.appendChild(t);
  setTimeout(() => { t.style.animation = 'toastOut .3s ease forwards'; setTimeout(() => t.remove(), 300); }, 3800);
}

/* ===================== THEME ===================== */
function initTheme() {
  const saved = DB.get('theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      DB.set('theme', next);
    });
  });
}

/* ===================== NAVBAR ===================== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 20));

  // Highlight active link
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .mob-nav-item').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });

  // Show/hide auth-dependent elements
  const user = Auth.user();
  document.querySelectorAll('[data-auth="logged-in"]').forEach(el => el.style.display = user ? '' : 'none');
  document.querySelectorAll('[data-auth="logged-out"]').forEach(el => el.style.display = user ? 'none' : '');
  if (user) {
    document.querySelectorAll('.nav-avatar').forEach(el => { el.textContent = Auth.initials(user.name); });
  }

  // Logout buttons
  document.querySelectorAll('[data-action="logout"]').forEach(btn => btn.addEventListener('click', () => Auth.logout()));

  // Notification badge
  const notifs = DB.get('notifications') || MOCK_NOTIFS;
  const unread = notifs.filter(n => !n.read).length;
  document.querySelectorAll('.notif-badge, .mob-notif-dot').forEach(el => {
    el.style.display = unread > 0 ? 'block' : 'none';
  });
}

/* ===================== BACK TO TOP ===================== */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 400));
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ===================== FADE IN ===================== */
function initFadeIn() {
  const els = document.querySelectorAll('.fade-in');
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.08 });
  els.forEach(el => obs.observe(el));
}

/* ===================== CONFETTI ===================== */
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.style.display = 'block';
  const colors = ['#c4714a','#7a9e7e','#f5c18e','#a85a38','#d4845e','#e0d8cc'];
  const particles = Array.from({ length: 140 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height,
    r: Math.random() * 7 + 3,
    d: Math.random() * 5 + 2,
    color: colors[Math.floor(Math.random() * colors.length)],
    tilt: Math.random() * 10 - 5,
    tiltAngle: 0,
    tiltInc: Math.random() * .07 + .05,
  }));
  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.tiltAngle += p.tiltInc;
      p.y += (Math.cos(0 + frame / 100) + p.d + p.r / 10) * .6;
      p.tilt = 15 * Math.sin(p.tiltAngle);
      ctx.beginPath();
      ctx.lineWidth = p.r;
      ctx.strokeStyle = p.color;
      ctx.moveTo(p.x + p.tilt + p.r / 4, p.y);
      ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 4);
      ctx.stroke();
    });
    frame++;
    if (frame < 200) requestAnimationFrame(draw);
    else { ctx.clearRect(0, 0, canvas.width, canvas.height); canvas.style.display = 'none'; }
  }
  draw();
}

/* ===================== RESOLUTION ===================== */
const Res = {
  get: () => DB.get('resolution'),
  set: (r) => DB.set('resolution', r),
  clear: () => DB.del('resolution'),

  daysSince: (dateStr) => {
    const start = new Date(dateStr);
    const now = new Date();
    return Math.max(1, Math.floor((now - start) / 86400000) + 1);
  },

  didCheckInToday: (r) => {
    if (!r || !r.lastCheckIn) return false;
    return new Date(r.lastCheckIn).toDateString() === new Date().toDateString();
  },

  checkIn: () => {
    const r = Res.get();
    if (!r) return;
    const today = new Date().toISOString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    const lastDate = r.lastCheckIn ? new Date(r.lastCheckIn).toDateString() : null;

    if (lastDate === yesterday || !lastDate) {
      r.streak = (r.streak || 0) + 1;
    } else if (lastDate !== new Date().toDateString()) {
      // Check streak freeze
      if (r.streakFreezeAvailable && r.streak > 0) {
        r.streakFreezeAvailable = false;
        showToast('Streak freeze used! Your streak is safe 🧊', 'default', '🧊');
      } else {
        r.streak = 1;
      }
    }
    r.lastCheckIn = today;
    r.checkIns = r.checkIns || [];
    r.checkIns.push(today);
    Res.set(r);

    // Add notification
    Notifications.add({ icon: '✅', text: 'Check-in saved! Keep going!', time: 'just now', read: false });
    return r.streak;
  },

  addJournal: (text, mood) => {
    const r = Res.get();
    if (!r) return;
    r.journal = r.journal || [];
    r.journal.unshift({ date: new Date().toISOString(), text, mood });
    Res.set(r);
  },

  updateProgress: (pct) => {
    const r = Res.get();
    if (!r) return;
    const old = r.progress || 0;
    r.progress = Math.max(0, Math.min(100, pct));
    Res.set(r);

    // Milestone check
    const milestones = [25, 50, 75, 100];
    milestones.forEach(m => {
      if (old < m && r.progress >= m) {
        Notifications.add({ icon: '🎯', text: `You hit ${m}% on your resolution! ${m === 100 ? 'Amazing! 🏆' : 'Keep going!'}`, time: 'just now', read: false });
        return m;
      }
    });
    return r;
  },

  complete: () => {
    const r = Res.get();
    if (!r) return;
    r.status = 'completed';
    r.endedDate = new Date().toISOString();
    r.progress = 100;
    History.add(r);
    Res.clear();
    Notifications.add({ icon: '🏆', text: 'Congratulations! You completed your resolution!', time: 'just now', read: false });
    showToast('Resolution completed! 🏆 Amazing work!', 'success', '🏆');
    launchConfetti();
  },

  abandon: () => {
    const r = Res.get();
    if (!r) return;
    r.status = 'abandoned';
    r.endedDate = new Date().toISOString();
    History.add(r);
    Res.clear();
  },

  getMilestone: (progress) => {
    if (progress >= 100) return { pct: 100, msg: 'Resolution Complete! You did it! 🏆', emoji: '🏆' };
    if (progress >= 75) return { pct: 75, msg: '75% done — the finish line is in sight!', emoji: '💪' };
    if (progress >= 50) return { pct: 50, msg: 'Halfway there! You\'re doing amazing!', emoji: '⭐' };
    if (progress >= 25) return { pct: 25, msg: 'First quarter done — momentum is building!', emoji: '🌱' };
    return null;
  },
};

/* ===================== HISTORY ===================== */
const History = {
  get: () => DB.get('history') || [],
  add: (r) => {
    const h = History.get();
    h.unshift(r);
    DB.set('history', h);
  },
};

/* ===================== NOTIFICATIONS ===================== */
const Notifications = {
  get: () => DB.get('notifications') || MOCK_NOTIFS,
  add: (n) => {
    const notifs = Notifications.get();
    notifs.unshift({ id: Date.now(), ...n, read: false });
    DB.set('notifications', notifs);
  },
  markAllRead: () => {
    const notifs = Notifications.get();
    notifs.forEach(n => n.read = true);
    DB.set('notifications', notifs);
  },
};

/* ===================== QUOTE OF THE DAY ===================== */
function getQuote() {
  const dayIndex = Math.floor(Date.now() / 86400000) % QUOTES.length;
  return QUOTES[dayIndex];
}

function renderQuoteBanner(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const q = getQuote();
  el.innerHTML = `
    <div class="quote-banner fade-in">
      <div class="quote-mark">"</div>
      <div>
        <div class="quote-text">${q.text}</div>
        ${q.author ? `<div class="quote-author">— ${q.author}</div>` : ''}
      </div>
    </div>`;
}

/* ===================== FEED CARD ===================== */
function renderFeedCard(d, idx) {
  const cheerKey = `cheer_${d.username}_${idx}`;
  const cheered = DB.get(cheerKey);
  const reactions = ['👏','🔥','💪','❤️'];
  return `
    <div class="feed-card fade-in">
      <div class="feed-card-header">
        <div class="avatar avatar-md" style="background:${avatarColor(d.username)}">${d.avatar || d.username.slice(0,2).toUpperCase()}</div>
        <div class="feed-card-user">
          <div class="feed-card-username">@${d.username}</div>
          <div class="feed-card-meta">Day ${d.days} · ${d.category}</div>
        </div>
        <span class="tag tag-sm ${d.progress >= 100 ? 'success' : 'accent'}">${d.progress}%</span>
      </div>
      <div class="feed-card-resolution">${d.resolution}</div>
      ${d.note ? `<div class="feed-card-note">${d.note}</div>` : ''}
      <div class="progress-track" style="margin-bottom:14px"><div class="progress-fill" style="width:${d.progress}%"></div></div>
      <div class="feed-card-footer">
        <div class="feed-stats">
          <span>🔥 ${d.streak} streak</span>
          <span>${d.mood}</span>
          <span>👏 ${d.cheers + (cheered ? 1 : 0)}</span>
        </div>
        <div class="cheer-btns">
          ${reactions.map(r => `<button class="cheer-btn${cheered === r ? ' cheered' : ''}" onclick="handleCheer('${cheerKey}','${r}',this)">${r}</button>`).join('')}
        </div>
      </div>
    </div>`;
}

function handleCheer(key, reaction, btn) {
  DB.set(key, reaction);
  btn.closest('.cheer-btns').querySelectorAll('.cheer-btn').forEach(b => b.classList.remove('cheered'));
  btn.classList.add('cheered');
  showToast('Cheer sent! 🎉', 'success', reaction);
}

function avatarColor(username) {
  const colors = ['#c4714a','#7a9e7e','#a85a38','#8a7060','#6a8e6e','#c48050'];
  let h = 0;
  for (let i = 0; i < username.length; i++) h = username.charCodeAt(i) + ((h << 5) - h);
  return colors[Math.abs(h) % colors.length];
}

/* ===================== HOME PAGE ===================== */
function initHomePage() {
  if (!Auth.requireLogin()) return;
  renderQuoteBanner('quote-container');

  const r = Res.get();
  const emptyState = document.getElementById('empty-state');
  const resView = document.getElementById('resolution-view');

  if (!r) {
    if (emptyState) emptyState.style.display = 'block';
    if (resView) resView.style.display = 'none';
    initNewResolutionForm();
  } else {
    if (emptyState) emptyState.style.display = 'none';
    if (resView) resView.style.display = 'block';
    renderResolution(r);
  }
}

function initNewResolutionForm() {
  const form = document.getElementById('new-resolution-form');
  if (!form) return;
  // Set today as default start date
  const startInput = document.getElementById('res-start');
  if (startInput) startInput.value = new Date().toISOString().split('T')[0];

  form.addEventListener('submit', e => {
    e.preventDefault();
    const text = document.getElementById('res-text').value.trim();
    const desc = document.getElementById('res-desc').value.trim();
    const category = document.getElementById('res-category').value;
    const start = document.getElementById('res-start').value;
    const end = document.getElementById('res-end').value;
    const buddy = document.getElementById('res-buddy').value.trim();

    if (!text || !category) { showToast('Please fill in the required fields', 'error', '⚠️'); return; }

    const resolution = {
      id: Date.now(),
      text, desc, category,
      startDate: start || new Date().toISOString(),
      endDate: end || null,
      progress: 0,
      streak: 0,
      lastCheckIn: null,
      checkIns: [],
      journal: [],
      buddy: buddy || null,
      streakFreezeAvailable: true,
    };
    Res.set(resolution);

    if (buddy) {
      Notifications.add({ icon: '🤝', text: `You invited @${buddy} as your resolution buddy!`, time: 'just now', read: false });
    }
    Notifications.add({ icon: '🌟', text: `New resolution set: "${text}". Let's go!`, time: 'just now', read: false });

    showToast('Resolution set! Your journey begins now 🌱', 'success', '🌱');
    setTimeout(() => location.reload(), 1000);
  });
}

function renderResolution(r) {
  // Title & meta
  const titleEl = document.getElementById('res-title');
  if (titleEl) titleEl.textContent = r.text;
  const catEl = document.getElementById('res-category-display');
  if (catEl) catEl.textContent = r.category;

  // Days counter
  const daysEl = document.getElementById('res-days');
  const days = Res.daysSince(r.startDate);
  if (daysEl) daysEl.textContent = `Day ${days}`;

  // Streak
  const streakEl = document.getElementById('res-streak');
  if (streakEl) streakEl.textContent = r.streak || 0;

  // Progress bar
  renderProgress(r.progress || 0);

  // Check-in button state
  const checkinBtn = document.getElementById('checkin-btn');
  if (checkinBtn) {
    const done = Res.didCheckInToday(r);
    checkinBtn.disabled = done;
    checkinBtn.textContent = done ? '✓ Checked in today!' : '✓ I worked on this today';
    if (!done) {
      checkinBtn.addEventListener('click', () => {
        const streak = Res.checkIn();
        checkinBtn.disabled = true;
        checkinBtn.textContent = '✓ Checked in today!';
        document.getElementById('res-streak').textContent = streak;
        showToast(`Check-in saved! 🔥 ${streak} day streak!`, 'success', '🔥');
      });
    }
  }

  // Progress update
  const progInput = document.getElementById('progress-input');
  const progSave = document.getElementById('progress-save');
  if (progInput) {
    progInput.value = r.progress || 0;
    progInput.addEventListener('input', () => {
      document.getElementById('progress-display').textContent = progInput.value + '%';
    });
  }
  if (progSave) {
    progSave.addEventListener('click', () => {
      const pct = parseInt(progInput.value);
      const updated = Res.updateProgress(pct);
      renderProgress(pct);
      const milestone = Res.getMilestone(pct);
      if (milestone) {
        showMilestone(milestone);
        launchConfetti();
      } else {
        showToast(`Progress updated to ${pct}%`, 'success', '📊');
      }
    });
  }

  // Journal
  renderJournal(r.journal || []);
  const journalForm = document.getElementById('journal-form');
  if (journalForm) {
    journalForm.addEventListener('submit', e => {
      e.preventDefault();
      const text = document.getElementById('journal-text').value.trim();
      const mood = document.querySelector('.mood-btn.selected')?.dataset.mood || '🙂';
      if (!text) return;
      Res.addJournal(text, mood);
      document.getElementById('journal-text').value = '';
      renderJournal(Res.get().journal);
      showToast('Journal entry saved 📝', 'success', '📝');
    });
  }

  // Mood buttons
  document.querySelectorAll('.mood-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
  });

  // Complete / Abandon
  document.getElementById('complete-btn')?.addEventListener('click', () => {
    if (confirm('Mark this resolution as complete? 🏆')) {
      Res.complete();
      setTimeout(() => location.reload(), 1500);
    }
  });
  document.getElementById('abandon-btn')?.addEventListener('click', () => {
    if (confirm("Are you sure? Every attempt is a step forward. This will move to your graveyard.")) {
      Res.abandon();
      showToast("Resolution archived. It's okay — you learned something. 💙", 'default', '💙');
      setTimeout(() => location.reload(), 1500);
    }
  });

  // Streak freeze
  const freezeBtn = document.getElementById('freeze-btn');
  if (freezeBtn) {
    freezeBtn.disabled = !r.streakFreezeAvailable;
    freezeBtn.textContent = r.streakFreezeAvailable ? '🧊 Use Streak Freeze' : '🧊 Freeze Used';
    freezeBtn.addEventListener('click', () => {
      const res = Res.get();
      res.streakFreezeAvailable = false;
      Res.set(res);
      showToast('Streak freeze activated! Your streak is safe for today 🧊', 'success', '🧊');
      freezeBtn.disabled = true;
      freezeBtn.textContent = '🧊 Freeze Used';
    });
  }

  // Weekly summary
  document.getElementById('weekly-summary-btn')?.addEventListener('click', () => {
    showWeeklySummary(r);
  });

  // Milestone display
  const m = Res.getMilestone(r.progress || 0);
  if (m && r.progress > 0) {
    const mBanner = document.getElementById('milestone-banner');
    if (mBanner) {
      mBanner.style.display = 'block';
      mBanner.querySelector('.milestone-emoji').textContent = m.emoji;
      mBanner.querySelector('.milestone-text').textContent = m.msg;
    }
  }

  // Buddy display
  if (r.buddy) {
    const buddyEl = document.getElementById('buddy-display');
    if (buddyEl) { buddyEl.textContent = `🤝 Accountability buddy: @${r.buddy}`; buddyEl.style.display = 'block'; }
  }
}

function renderProgress(pct) {
  const fill = document.getElementById('progress-fill');
  const label = document.getElementById('progress-label');
  if (fill) fill.style.width = pct + '%';
  if (label) label.textContent = pct + '%';
  if (fill && pct === 100) fill.classList.add('success');
}

function renderJournal(entries) {
  const container = document.getElementById('journal-entries');
  if (!container) return;
  if (!entries.length) {
    container.innerHTML = '<p style="color:var(--text-sec);font-size:13px;font-style:italic">No entries yet. Write your first one!</p>';
    return;
  }
  container.innerHTML = entries.slice(0, 5).map(e => `
    <div class="journal-entry">
      <div class="journal-entry-meta">
        <span class="journal-entry-date">${new Date(e.date).toLocaleDateString('en-GB', { day:'numeric', month:'short' })}</span>
        <span class="journal-entry-mood">${e.mood}</span>
      </div>
      <div class="journal-entry-text">${e.text}</div>
    </div>`).join('');
}

function showMilestone(m) {
  const banner = document.getElementById('milestone-banner');
  if (banner) {
    banner.style.display = 'block';
    banner.querySelector('.milestone-emoji').textContent = m.emoji;
    banner.querySelector('.milestone-text').textContent = m.msg;
  }
  showToast(m.msg, 'success', m.emoji);
}

function showWeeklySummary(r) {
  const modal = document.getElementById('summary-modal');
  if (!modal) return;
  const checkIns = (r.checkIns || []).filter(d => {
    const date = new Date(d);
    return (new Date() - date) < 7 * 86400000;
  }).length;
  const moods = (r.journal || []).slice(0, 7).map(e => e.mood);
  const moodStr = moods.join(' ') || '—';
  document.getElementById('summary-checkins').textContent = checkIns;
  document.getElementById('summary-streak').textContent = r.streak || 0;
  document.getElementById('summary-progress').textContent = (r.progress || 0) + '%';
  document.getElementById('summary-moods').textContent = moodStr;
  modal.classList.add('open');
  modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });
}

/* ===================== FRIENDS PAGE ===================== */
function initFriendsPage() {
  if (!Auth.requireLogin()) return;

  let currentFilter = 'all';
  let displayData = [...MOCK_FEED];

  function renderFeed(data) {
    const container = document.getElementById('feed-container');
    if (!container) return;
    if (!data.length) {
      container.innerHTML = '<div class="empty-state"><div class="empty-icon">👥</div><div class="empty-title">Nothing here yet</div><div class="empty-sub">Follow people to see their updates in your feed.</div></div>';
      return;
    }
    container.innerHTML = data.map((d, i) => renderFeedCard(d, i)).join('');
    initFadeIn();
  }

  renderFeed(displayData);

  // Filters
  document.querySelectorAll('.feed-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.feed-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      if (currentFilter === 'completed') {
        renderFeed(MOCK_COMPLETED.map(c => ({ ...c, progress: 100, streak: 0, days: 0, note: '', mood: '🏆', cheers: c.cheers })));
      } else {
        renderFeed(MOCK_FEED);
      }
    });
  });

  // Search
  const searchInput = document.getElementById('friend-search');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.toLowerCase();
      if (!q) { renderFeed(MOCK_FEED); return; }
      const filtered = MOCK_FEED.filter(d => d.username.includes(q) || d.name.toLowerCase().includes(q) || d.resolution.toLowerCase().includes(q));
      renderFeed(filtered);
      if (!filtered.length) showToast(`No results for "${q}"`, 'default', '🔍');
    });
  }
}

/* ===================== EXPLORE PAGE ===================== */
function initExplorePage() {
  let currentCat = 'All';

  function renderExplore(data) {
    const grid = document.getElementById('explore-grid');
    if (!grid) return;
    grid.innerHTML = data.map(d => `
      <div class="explore-card fade-in">
        <div class="explore-card-top">
          <div class="avatar avatar-sm" style="background:${avatarColor(d.username)}">${d.avatar}</div>
          <span class="tag tag-sm">${d.category}</span>
        </div>
        <div class="explore-card-resolution">${d.resolution}</div>
        <div class="explore-card-meta">@${d.username} · Day ${d.days} · 🔥 ${d.streak} streak</div>
        <div class="progress-track" style="margin-bottom:10px"><div class="progress-fill" style="width:${d.progress}%"></div></div>
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text-sec)">
          <span>${d.progress}% complete</span>
          <span>👏 ${d.cheers}</span>
        </div>
      </div>`).join('');
    initFadeIn();
  }

  renderExplore(MOCK_FEED);

  // Category filter
  document.querySelectorAll('.cat-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCat = btn.dataset.cat;
      const filtered = currentCat === 'All' ? MOCK_FEED : MOCK_FEED.filter(d => d.category === currentCat);
      renderExplore(filtered.length ? filtered : MOCK_FEED);
    });
  });

  // Completed section
  const compContainer = document.getElementById('completed-container');
  if (compContainer) {
    compContainer.innerHTML = MOCK_COMPLETED.map(c => `
      <div class="feed-card fade-in" style="border-left:3px solid var(--success)">
        <div class="feed-card-header">
          <div class="avatar avatar-md" style="background:${avatarColor(c.username)}">${c.avatar}</div>
          <div class="feed-card-user">
            <div class="feed-card-username">@${c.username}</div>
            <div class="feed-card-meta">Completed ${c.completedDate}</div>
          </div>
          <span class="tag success">Done ✓</span>
        </div>
        <div class="feed-card-resolution">${c.resolution}</div>
        <div class="progress-track"><div class="progress-fill success" style="width:100%"></div></div>
        <div style="display:flex;justify-content:flex-end;margin-top:10px;font-size:12px;color:var(--text-sec)">👏 ${c.cheers} cheers</div>
      </div>`).join('');
    initFadeIn();
  }
}

/* ===================== PROFILE PAGE ===================== */
function initProfilePage() {
  if (!Auth.requireLogin()) return;
  const user = Auth.user();
  if (!user) return;

  // Avatar
  document.querySelectorAll('.profile-avatar').forEach(el => {
    el.textContent = Auth.initials(user.name);
  });
  document.getElementById('profile-name')?.setAttribute('textContent', user.name);
  const nameEls = document.querySelectorAll('[data-profile="name"]');
  nameEls.forEach(el => el.textContent = user.name);
  document.querySelectorAll('[data-profile="username"]').forEach(el => el.textContent = '@' + user.username);
  document.querySelectorAll('[data-profile="bio"]').forEach(el => el.textContent = user.bio || 'No bio yet — add one in settings.');
  document.querySelectorAll('[data-profile="joined"]').forEach(el => el.textContent = 'Joined ' + (user.joinDate ? new Date(user.joinDate).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) : 'recently'));

  // Privacy toggle
  const toggle = document.getElementById('privacy-toggle');
  if (toggle) {
    toggle.checked = user.isPublic;
    toggle.addEventListener('change', () => {
      user.isPublic = toggle.checked;
      Auth.login(user);
      showToast(user.isPublic ? 'Profile set to Public' : 'Profile set to Private', 'success', user.isPublic ? '🌍' : '🔒');
    });
  }

  // Stats
  const history = History.get();
  const completed = history.filter(h => h.status === 'completed');
  const r = Res.get();
  const totalCheckIns = [...history, r].filter(Boolean).reduce((sum, res) => sum + (res.checkIns?.length || 0), 0);
  const longestStreak = [...history, r].filter(Boolean).reduce((max, res) => Math.max(max, res.streak || 0), 0);

  document.getElementById('stat-completed')?.setAttribute('textContent', completed.length);
  document.querySelectorAll('[data-stat="completed"]').forEach(el => el.textContent = completed.length);
  document.querySelectorAll('[data-stat="streak"]').forEach(el => el.textContent = longestStreak);
  document.querySelectorAll('[data-stat="checkins"]').forEach(el => el.textContent = totalCheckIns);

  // Favourite mood
  const allMoods = history.concat(r ? [r] : []).flatMap(res => (res.journal || []).map(j => j.mood));
  const moodFreq = {};
  allMoods.forEach(m => moodFreq[m] = (moodFreq[m] || 0) + 1);
  const favMood = Object.entries(moodFreq).sort((a,b) => b[1]-a[1])[0]?.[0] || '🙂';
  document.querySelectorAll('[data-stat="mood"]').forEach(el => el.textContent = favMood);

  // Current resolution
  const resSection = document.getElementById('current-res-section');
  if (resSection) {
    if (r) {
      resSection.innerHTML = `
        <div class="card">
          <div style="font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--accent);margin-bottom:8px">${r.category}</div>
          <div style="font-family:var(--serif);font-size:1.2rem;font-weight:700;margin-bottom:12px">${r.text}</div>
          <div class="progress-track"><div class="progress-fill" style="width:${r.progress||0}%"></div></div>
          <div style="font-size:12px;color:var(--text-sec);margin-top:6px">${r.progress||0}% · Day ${Res.daysSince(r.startDate)} · 🔥 ${r.streak||0} streak</div>
        </div>`;
    } else {
      resSection.innerHTML = '<p style="color:var(--text-sec);font-size:14px">No active resolution. <a href="home.html" style="color:var(--accent)">Set one now →</a></p>';
    }
  }

  // Timeline
  renderTimeline();

  // Share profile
  document.getElementById('share-profile-btn')?.addEventListener('click', () => {
    navigator.clipboard.writeText(window.location.href).then(() => showToast('Profile link copied! 🔗', 'success', '🔗'));
  });

  // Settings form
  const settingsForm = document.getElementById('settings-form');
  if (settingsForm) {
    document.getElementById('settings-name').value = user.name || '';
    document.getElementById('settings-username').value = user.username || '';
    document.getElementById('settings-bio').value = user.bio || '';
    settingsForm.addEventListener('submit', e => {
      e.preventDefault();
      user.name = document.getElementById('settings-name').value.trim();
      user.username = document.getElementById('settings-username').value.trim();
      user.bio = document.getElementById('settings-bio').value.trim();
      Auth.login(user);
      showToast('Settings saved!', 'success', '✓');
      setTimeout(() => location.reload(), 800);
    });
  }
}

function renderTimeline() {
  const container = document.getElementById('history-timeline');
  if (!container) return;
  const history = History.get();
  if (!history.length) {
    container.innerHTML = '<p style="color:var(--text-sec);font-size:14px">No past resolutions yet. Your completed ones will appear here.</p>';
    return;
  }
  container.innerHTML = `<div class="timeline">` + history.map(r => `
    <div class="timeline-item">
      <div class="timeline-dot ${r.status}"></div>
      <div class="timeline-content">
        <div class="timeline-title">${r.text}</div>
        <div class="timeline-meta">${r.category} · ${r.status === 'completed' ? '✓ Completed' : '○ Abandoned'} · ${new Date(r.endedDate||r.startDate).toLocaleDateString('en-GB', { month:'short', year:'numeric' })} · ${r.progress||0}% · 🔥 ${r.streak||0} streak</div>
      </div>
    </div>`).join('') + '</div>';
}

/* ===================== NOTIFICATIONS PAGE ===================== */
function initNotificationsPage() {
  if (!Auth.requireLogin()) return;
  const notifs = Notifications.get();
  const container = document.getElementById('notifs-container');

  function render() {
    if (!container) return;
    container.innerHTML = notifs.map(n => `
      <div class="notif-item${n.read ? '' : ' unread'}">
        <div class="notif-icon">${n.icon}</div>
        <div class="notif-body">
          <div class="notif-text">${n.text}</div>
          <div class="notif-time">${n.time}</div>
        </div>
        ${!n.read ? '<div class="notif-dot"></div>' : ''}
      </div>`).join('');
  }

  render();

  document.getElementById('mark-read-btn')?.addEventListener('click', () => {
    Notifications.markAllRead();
    document.querySelectorAll('.notif-item').forEach(el => { el.classList.remove('unread'); });
    document.querySelectorAll('.notif-dot').forEach(el => el.remove());
    showToast('All notifications marked as read', 'success', '✓');
  });
}

/* ===================== GRAVEYARD PAGE ===================== */
function initGraveyardPage() {
  if (!Auth.requireLogin()) return;
  const container = document.getElementById('graveyard-container');
  const history = History.get().filter(r => r.status === 'abandoned');

  if (!container) return;
  if (!history.length) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🌿</div>
        <div class="empty-title">Nothing here yet</div>
        <div class="empty-sub">This is where abandoned resolutions rest. Nothing here means you've seen things through!</div>
      </div>`;
    return;
  }

  const msgs = [
    "Every step forward counts, even the ones that stopped short.",
    "You began. That already took courage.",
    "The attempt itself was growth.",
    "Sometimes the timing isn't right — that's okay.",
    "You learned something. That's never wasted.",
  ];

  container.innerHTML = history.map((r, i) => `
    <div class="graveyard-card">
      <div class="graveyard-title">${r.text}</div>
      <div class="graveyard-meta">${r.category} · Started ${new Date(r.startDate).toLocaleDateString('en-GB', { month:'short', year:'numeric' })} · ${r.progress||0}% complete · 🔥 ${r.streak||0} day streak</div>
      <div class="graveyard-msg">${msgs[i % msgs.length]}</div>
    </div>`).join('');
}

/* ===================== AUTH PAGE ===================== */
function initAuthPage() {
  if (Auth.isLoggedIn()) { window.location.href = 'home.html'; return; }

  // Tabs
  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.auth-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('panel-' + tab.dataset.tab)?.classList.add('active');
    });
  });

  // Visibility picker
  let chosenVisibility = 'public';
  document.querySelectorAll('.vis-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.vis-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      chosenVisibility = opt.dataset.vis;
    });
  });

  // Login
  document.getElementById('login-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const pass = document.getElementById('login-pass').value;
    const stored = DB.get('registered_' + email.toLowerCase());
    if (!stored || stored.password !== pass) {
      showToast('Invalid email or password', 'error', '⚠️');
      return;
    }
    Auth.login(stored.user);
    showToast('Welcome back, ' + stored.user.name + '! 👋', 'success', '👋');
    setTimeout(() => { window.location.href = 'home.html'; }, 800);
  });

  // Register
  document.getElementById('register-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const username = document.getElementById('reg-username').value.trim().toLowerCase();
    const email = document.getElementById('reg-email').value.trim().toLowerCase();
    const pass = document.getElementById('reg-pass').value;
    const confirm = document.getElementById('reg-confirm').value;

    if (!name || !username || !email || !pass) { showToast('Please fill all fields', 'error', '⚠️'); return; }
    if (pass !== confirm) { showToast('Passwords do not match', 'error', '⚠️'); return; }
    if (pass.length < 6) { showToast('Password must be at least 6 characters', 'error', '⚠️'); return; }

    const user = { name, username, email, isPublic: chosenVisibility === 'public', joinDate: new Date().toISOString() };
    DB.set('registered_' + email, { user, password: pass });
    Auth.login(user);
    Notifications.add({ icon: '🌟', text: `Welcome to Resolve, ${name}! Set your first resolution to begin.`, time: 'just now', read: false });
    showToast('Account created! Welcome, ' + name + ' 🎉', 'success', '🎉');
    setTimeout(() => { window.location.href = 'home.html'; }, 800);
  });
}

/* ===================== LANDING PAGE ===================== */
function initLandingPage() {
  if (Auth.isLoggedIn()) {
    document.querySelectorAll('[data-auth="logged-in-link"]').forEach(el => {
      el.href = 'home.html';
      el.textContent = 'Go to my Resolve →';
    });
  }

  // Public feed preview
  const previewContainer = document.getElementById('public-preview');
  if (previewContainer) {
    previewContainer.innerHTML = MOCK_FEED.slice(0, 4).map(d => `
      <div class="preview-card fade-in">
        <div class="avatar avatar-sm" style="background:${avatarColor(d.username)}">${d.avatar}</div>
        <div class="preview-content">
          <div class="preview-resolution">${d.resolution}</div>
          <div class="preview-meta">@${d.username} · ${d.category} · Day ${d.days}</div>
        </div>
        <div class="preview-progress">
          <div class="progress-track"><div class="progress-fill" style="width:${d.progress}%"></div></div>
          <div style="font-size:11px;color:var(--text-sec);text-align:right;margin-top:3px">${d.progress}%</div>
        </div>
      </div>`).join('');
    initFadeIn();
  }
}

/* ===================== BOOT ===================== */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initBackToTop();
  initFadeIn();

  const page = window.location.pathname.split('/').pop() || 'index.html';

  if (page === 'index.html' || page === '') initLandingPage();
  else if (page === 'auth.html') initAuthPage();
  else if (page === 'home.html') initHomePage();
  else if (page === 'friends.html') initFriendsPage();
  else if (page === 'explore.html') initExplorePage();
  else if (page === 'profile.html') initProfilePage();
  else if (page === 'notifications.html') initNotificationsPage();
  else if (page === 'graveyard.html') initGraveyardPage();
});

// Expose globally
window.showToast = showToast;
window.handleCheer = handleCheer;
