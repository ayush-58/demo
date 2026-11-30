// Hostel Flow — After Hours Edition (Role-Based Auth + PostgreSQL + Gemini AI)

const ICONS = {
  zap: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" width="18" height="18"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="15" height="15"><polyline points="6 9 12 15 18 9"/></svg>',
  dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></svg>',
  sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17" height="17"><path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z"/><path d="M5 18l.9 2.1L8 21l-2.1.9L5 24l-.9-2.1L2 21l2.1-.9L5 18z"/></svg>',
  ticket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" width="16" height="16"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  qr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3z"/><path d="M20 14v3h-3"/><path d="M14 20h6"/></svg>',
  qrLarge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="115" height="115"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3z"/><path d="M20 14v3h-3"/><path d="M14 20h6"/></svg>',
  megaphone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>',
  shieldAlert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
  lifeBuoy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="19" height="19"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="4.93" y1="4.93" x2="9.17" y2="9.17"/><line x1="14.83" y1="14.83" x2="19.07" y2="19.07"/><line x1="14.83" y1="9.17" x2="19.07" y2="4.93"/><line x1="4.93" y1="19.07" x2="9.17" y2="14.83"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  checkCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
  activity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
  wrench: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  arrowUpRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="15" height="15"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
  imagePlus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
  mapPin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  alertTriangle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
};

const JOKES = [
  ['When Wi-Fi drops before submission…', 'The router really chose violence. 💀', '📶'],
  ['When your complaint gets fixed…', 'Rare hostel W. We love to see it. 🔥', '🏆'],
  ['Hostel water supply at 6 AM…', 'Hydration is now a premium feature. 😭', '🚿']
];

const QR_LOCATIONS = [
  'Block A · Bathroom',
  'Block A · Room 205',
  'Block B · Study area',
  'Block B · Water cooler',
  'Block C · 3rd floor corridor',
  'Block D · Common room'
];

const POLL_OPTIONS = [
  'Wi-Fi disappearing at the worst time',
  'Water timing that has its own timezone',
  'Mess menu plot twists',
  'That one loud 2 AM phone call'
];

const state = {
  token: localStorage.getItem('hf_token') || '',
  user: null,
  showLanding: true,
  authTab: 'login', // 'login' | 'register'
  loginRole: 'STUDENT', // 'STUDENT' | 'STAFF' | 'ADMIN'
  authError: '',
  authBusy: false,

  page: 'dashboard',
  mobile: false,
  notice: false,
  assistant: false,
  chatMessages: [
    { role: 'bot', text: 'Hey! 👋 Need help with a complaint, ticket status, or hostel info? Ask me anything!' }
  ],
  chatInput: '',
  chatLoading: false,
  toast: '',
  toastTimer: null,
  query: '',
  meme: 0,
  vibe: 'Surviving 🫠',
  xp: 240,
  claimed: false,
  poll: -1,
  qr: 'Block A · Bathroom',
  emergency: 'Electrical sparks',
  emergencyDetails: '',
  form: {
    title: '',
    category: 'Plumbing',
    block: 'Block A',
    room: '205',
    priority: 'Medium',
    description: '',
    photo: ''
  },
  tickets: [],
  staffList: [],
  selectedTicketId: null,
  announcements: [],
  buzzPosts: [],
  buzzDraft: '',
  likedPosts: new Set(),
  loading: false,
  dbError: ''
};

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function initials(name) {
  return String(name || 'HF')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0].toUpperCase())
    .join('') || 'HF';
}

function backendStatus(s) {
  return {
    SUBMITTED: 'Submitted',
    ASSIGNED: 'Assigned',
    IN_PROGRESS: 'In Progress',
    RESOLVED: 'Resolved',
    CLOSED: 'Closed'
  }[s] || s || 'Submitted';
}

function backendPriority(p) {
  return {
    NORMAL: 'Medium',
    HIGH: 'High',
    EMERGENCY: 'Critical'
  }[p] || p || 'Medium';
}

function statusClass(s) {
  const label = backendStatus(s);
  if (label === 'Resolved' || label === 'Closed') return 'green';
  if (label === 'In Progress') return 'blue';
  if (label === 'Assigned') return 'purple';
  return 'orange';
}

function categoryLabel(c) {
  const map = {
    PLUMBING: 'Plumbing',
    ELECTRICAL: 'Electrical',
    INTERNET: 'Internet',
    CLEANING: 'Cleaning',
    FURNITURE: 'Furniture',
    SECURITY: 'Security',
    OTHER: 'Other'
  };
  return map[String(c || '').toUpperCase()] || c || 'Other';
}

function categoryCode(c) { return String(c || 'OTHER').toUpperCase(); }
function priorityCode(p) {
  if (p === 'Critical') return 'EMERGENCY';
  if (p === 'High') return 'HIGH';
  return 'NORMAL';
}

function say(msg) {
  state.toast = msg;
  if (state.toastTimer) clearTimeout(state.toastTimer);
  render();
  state.toastTimer = setTimeout(() => {
    state.toast = '';
    render();
  }, 3200);
}

async function api(url, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (state.token) {
    headers.Authorization = `Bearer ${state.token}`;
  }
  const res = await fetch(url, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && state.user) {
      logout();
    }
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

function logout() {
  state.token = '';
  state.user = null;
  state.showLanding = true;
  state.tickets = [];
  state.staffList = [];
  state.page = 'dashboard';
  localStorage.removeItem('hf_token');
  render();
}

async function boot() {
  if (!state.token) {
    render();
    return;
  }
  state.loading = true;
  render();
  try {
    const me = await api('/api/auth/me');
    state.user = me.user;
    state.form.block = state.user.hostel_block || 'Block A';
    state.form.room = state.user.room_number || '205';
    await loadWorkspaceData();
  } catch {
    logout();
  } finally {
    state.loading = false;
    render();
  }
}

async function loadWorkspaceData() {
  state.dbError = '';
  try {
    const calls = [
      api('/api/complaints'),
      api('/api/announcements'),
      api('/api/buzz')
    ];
    if (state.user?.role === 'ADMIN') {
      calls.push(api('/api/staff'));
    }
    const [tickets, announcements, buzzPosts, staffList] = await Promise.all(calls);
    state.tickets = tickets;
    state.announcements = announcements;
    state.buzzPosts = buzzPosts;
    if (staffList) state.staffList = staffList;
    if (!state.selectedTicketId && tickets.length) {
      state.selectedTicketId = tickets[0].id;
    }
  } catch (err) {
    state.dbError = err.message;
  }
}

// ---------------- LANDING PAGE ----------------
function renderLandingPage() {
  const tickerText = '⚡ REPORT IN 10 SECONDS  •  🛠️ ADMIN ASSIGNS IN REAL TIME  •  🤖 GEMINI AI ASSISTANT  •  📍 QR LOCATION SCAN  •  🍿 HOSTEL BUZZ FEED  •  🚨 24/7 EMERGENCY HELP  •  ';

  return `
    <div class="landing">
      <nav class="land-nav">
        <div class="land-logo">
          <div class="brandmark">${ICONS.zap}</div>
          <div>
            <b>hostel<span>flow</span></b>
            <small>AFTER HOURS EDITION</small>
          </div>
        </div>
        <div class="land-nav-actions">
          <button class="land-ghost" data-goauth="register">Student Sign Up</button>
          <button class="land-cta" data-goauth="login">Enter Portal →</button>
        </div>
      </nav>

      <section class="land-hero">
        <div>
          <span class="land-pill">✨ BMSCE HOSTEL · CAMPUS LIFE, UPGRADED</span>
          <h1 class="land-quote">
            From <span class="hl-pink">midnight leaks</span> to <span class="hl-purple">Wi-Fi blues</span>,<br/>
            Drop a ticket—<span class="hl-lime">no more queues.</span>
          </h1>
          <p class="land-sub">
            “Tap, assign, and watch it mend—hostel chaos meets its end.”<br/>
            One unified portal for Students, Staff, and Admin with live PostgreSQL tracking and a built-in Gemini AI helper.
          </p>
          <div class="land-btns">
            <button class="land-primary-lg" data-goauth="login">Sign In / Get Started →</button>
            <button class="land-sec-lg" data-action="open-assistant">${ICONS.sparkles} Ask Flow AI</button>
          </div>
        </div>

        <div class="land-stage">
          <div class="land-stage-orb"></div>
          <div class="land-house">🏠</div>
          <div class="stage-card c1">
            ⚡ HF-1048 · Fixed!
            <small>Tap repaired in Block A</small>
          </div>
          <div class="stage-card c2">
            🛠️ Admin Assigned
            <small>Mohan → Plumbing Team</small>
          </div>
          <div class="stage-card c3">
            ✨ Flow AI Online
            <small>Powered by Gemini</small>
          </div>
          <div class="stage-card c4">
            ⭐ +20 XP Unlocked
            <small>Hostel Hero Streak</small>
          </div>
        </div>
      </section>

      <div class="land-ticker">
        <div class="land-ticker-track">${tickerText.repeat(4)}</div>
      </div>

      <section class="land-steps-wrap">
        <div class="land-steps-head">
          <small>HOW HOSTEL FLOW WORKS</small>
          <h2>Three steps from broken to sorted</h2>
          <p>Built so nothing gets lost in random WhatsApp groups.</p>
        </div>

        <div class="land-steps">
          <article class="land-step">
            <div class="land-step-num">01</div>
            <h3>Student Reports</h3>
            <p>Register once with your unique USN, snap a photo or scan a hostel QR code, and raise a complaint in seconds.</p>
          </article>
          <article class="land-step">
            <div class="land-step-num">02</div>
            <h3>Admin Assigns</h3>
            <p>Hostel Admin reviews incoming complaints live in the Control Room and assigns them to the right maintenance staff.</p>
          </article>
          <article class="land-step">
            <div class="land-step-num">03</div>
            <h3>Staff Resolves</h3>
            <p>Staff updates ticket progress from Assigned to Resolved in Maintenance HQ while you track every step live.</p>
          </article>
        </div>
      </section>

      <div class="land-footer-cta">
        <div>
          <h3>Ready to sort out hostel life?</h3>
          <p>Sign in with your Student USN, Staff ID, or Admin credentials.</p>
        </div>
        <button class="land-cta" data-goauth="login">Launch Hostel Flow →</button>
      </div>
    </div>
  `;
}

// ---------------- AUTH PAGE ----------------
function renderAuthPage() {
  const idLabel =
    state.loginRole === 'STUDENT' ? 'USN (University Seat Number)' :
    state.loginRole === 'STAFF' ? 'Staff Login ID / Designation' :
    'Admin Unique ID';
  const idPlaceholder =
    state.loginRole === 'STUDENT' ? 'e.g. 1BM22CS001' :
    state.loginRole === 'STAFF' ? 'e.g. Plumber-01 or IT-Support' :
    'Mohan';

  return `
    <div class="authshell">
      <div class="authcard">
        <button class="auth-back" data-action="back-landing">← Back to Home</button>
        <div class="authbrand">
          <div class="brandmark">${ICONS.zap}</div>
          <div>
            <b>hostel<span>flow</span></b>
            <small>AFTER HOURS EDITION · BMSCE HOSTEL</small>
          </div>
        </div>

        <div class="authtabs">
          <button class="${state.authTab === 'login' ? 'active' : ''}" data-authtab="login">Sign In</button>
          <button class="${state.authTab === 'register' ? 'active' : ''}" data-authtab="register">Create Student Account</button>
        </div>

        ${state.authError ? `<div class="autherr">${esc(state.authError)}</div>` : ''}

        ${state.authTab === 'login' ? `
          <form id="login-form">
            <label>Select your designation</label>
            <div class="rolepills">
              <button type="button" class="${state.loginRole === 'STUDENT' ? 'active' : ''}" data-loginrole="STUDENT">Student</button>
              <button type="button" class="${state.loginRole === 'STAFF' ? 'active' : ''}" data-loginrole="STAFF">Staff</button>
              <button type="button" class="${state.loginRole === 'ADMIN' ? 'active' : ''}" data-loginrole="ADMIN">Admin</button>
            </div>

            <label>
              ${idLabel}
              <input name="identifier" placeholder="${idPlaceholder}" required />
            </label>
            <label>
              Password
              <input type="password" name="password" placeholder="Enter your password" required />
            </label>

            <button class="primary wide" type="submit" ${state.authBusy ? 'disabled' : ''}>
              ${state.authBusy ? 'Signing in...' : `Sign in as ${state.loginRole[0] + state.loginRole.slice(1).toLowerCase()}`}
            </button>
          </form>

          <div class="authnote">
            <b>Access rules:</b><br/>
            • <b>Students:</b> Create one account per USN &amp; log in with USN + password.<br/>
            • <b>Staff:</b> Use the Login ID &amp; password assigned by Admin.<br/>
            • <b>Admin:</b> Single Admin account (ID: <code>Mohan</code>).
          </div>
        ` : `
          <form id="register-form">
            <label>
              Full Name *
              <input name="full_name" placeholder="e.g. Adithya G." required />
            </label>
            <label>
              USN (One account per USN) *
              <input name="usn" placeholder="e.g. 1BM22CS001" style="text-transform:uppercase" required />
            </label>
            <div class="formtwo">
              <label>
                Hostel Block
                <select name="hostel_block">
                  <option>Block A</option>
                  <option>Block B</option>
                  <option>Block C</option>
                  <option>Block D</option>
                </select>
              </label>
              <label>
                Room Number
                <input name="room_number" placeholder="e.g. 205" value="205" />
              </label>
            </div>
            <label>
              Password (min 6 characters) *
              <input type="password" name="password" minlength="6" placeholder="Create a password" required />
            </label>

            <button class="primary wide" type="submit" ${state.authBusy ? 'disabled' : ''}>
              ${state.authBusy ? 'Creating account...' : 'Create Student Account'}
            </button>
          </form>
          <div class="authnote">
            Staff accounts cannot be self-registered. Please contact Hostel Admin (<b>Mohan</b>) for staff credentials.
          </div>
        `}
      </div>
    </div>
  `;
}

// ---------------- SIDEBAR & HEADER ----------------
function renderSidebar() {
  const role = state.user.role;
  let navItems = [];

  if (role === 'ADMIN') {
    navItems = [
      ['dashboard', 'Admin Control Room', 'dashboard'],
      ['staff', 'Staff Accounts', 'users'],
      ['complaints', 'All Complaints', 'ticket'],
      ['announcements', 'Announcements', 'megaphone'],
      ['buzz', 'Hostel Buzz', 'sparkles']
    ];
  } else if (role === 'STAFF') {
    navItems = [
      ['dashboard', 'Maintenance HQ', 'dashboard'],
      ['announcements', 'Announcements', 'megaphone']
    ];
  } else {
    navItems = [
      ['dashboard', 'Overview', 'dashboard'],
      ['buzz', 'Hostel Buzz', 'sparkles'],
      ['complaints', 'My complaints', 'ticket'],
      ['raise', 'Raise a complaint', 'plus'],
      ['qr', 'Scan location QR', 'qr'],
      ['announcements', 'Announcements', 'megaphone'],
      ['emergency', 'Emergency help', 'shieldAlert']
    ];
  }

  const openCount = state.tickets.filter(t => t.status !== 'RESOLVED' && t.status !== 'CLOSED').length;

  return `
    <aside class="sidebar ${state.mobile ? 'open' : ''}">
      <div class="brand">
        <div class="brandmark">${ICONS.zap}</div>
        <div>
          <b>hostel<span>flow</span></b>
          <small>HOSTEL LIFE, SORTED.</small>
        </div>
        <button class="close mobile-only" data-action="close-mobile">${ICONS.x}</button>
      </div>

      <div class="hostel">
        <div class="hostelbadge">B</div>
        <div>
          <b>BMSCE Hostel</b>
          <small>${esc(state.user.hostel_block || 'Campus')}</small>
        </div>
        ${ICONS.chevronDown}
      </div>

      <div class="navlabel">WORKSPACE</div>
      ${navItems.map(([id, label, icon]) => {
        const active = state.page === id || (state.page === 'ticket' && id === 'complaints');
        return `
          <button class="nav ${active ? 'active' : ''}" data-nav="${id}">
            ${ICONS[icon]}
            ${label}
            ${(id === 'complaints' || (role !== 'STUDENT' && id === 'dashboard')) ? `<em>${openCount}</em>` : ''}
          </button>
        `;
      }).join('')}

      <div class="sidebottom">
        <div class="help">
          ${ICONS.lifeBuoy}
          <b>Need a hand?</b>
          <p>Our Gemini-powered hostel assistant is one tap away.</p>
          <button data-action="open-assistant">Ask Flow Assistant ↗</button>
        </div>
        <div class="profile">
          <div class="avatar">${esc(initials(state.user.full_name))}</div>
          <div>
            <b>${esc(state.user.full_name)}</b>
            <small>${esc(state.user.usn || state.user.designation || state.user.role)}</small>
          </div>
          <span>•••</span>
        </div>
      </div>
    </aside>
  `;
}

function renderHeader() {
  return `
    <header>
      <button class="hamb mobile-only" data-action="open-mobile">${ICONS.menu}</button>
      <div class="crumb">BMSCE HOSTEL <span>/</span> ${esc(state.page.toUpperCase())}</div>
      <div class="topright">
        <span class="rolebadge">${esc(state.user.role)}</span>
        <button class="bell" data-action="toggle-notice">${ICONS.bell}<i></i></button>
        <button class="logoutbtn" data-action="logout">Logout</button>
        ${state.notice ? `
          <div class="noticepop">
            <b>Notifications</b>
            <p>• Live data synced with PostgreSQL.</p>
            <p>• ${state.tickets.filter(t => t.status === 'SUBMITTED').length} tickets awaiting action.</p>
          </div>
        ` : ''}
      </div>
    </header>
  `;
}

// ---------------- ADMIN DASHBOARD & STAFF MANAGEMENT ----------------
function renderAdminDashboard() {
  const total = state.tickets.length;
  const unassigned = state.tickets.filter(c => !c.assigned_staff_id).length;
  const inProgress = state.tickets.filter(c => c.status === 'IN_PROGRESS' || c.status === 'ASSIGNED').length;
  const resolved = state.tickets.filter(c => c.status === 'RESOLVED' || c.status === 'CLOSED').length;

  return `
    <div class="pagetitle">
      <div>
        <small class="eyebrow">ADMIN CONTROL ROOM · MOHAN</small>
        <h1>Complaint Assignment HQ 🛠️</h1>
        <p>Monitor student complaints in real time and assign them to Staff.</p>
      </div>
      <button class="primary" data-action="refresh-complaints">${ICONS.activity} Refresh</button>
    </div>

    ${state.dbError ? `<div class="panel" style="color:#d65f5f;margin-bottom:16px">Database error: ${esc(state.dbError)}</div>` : ''}

    <div class="stats">
      <div class="stat"><div class="staticon purple">${ICONS.ticket}</div><small>Total complaints</small><b>${total}</b><span>All student tickets</span></div>
      <div class="stat"><div class="staticon orange">${ICONS.clock}</div><small>Unassigned</small><b>${unassigned}</b><span>Need staff assignment</span></div>
      <div class="stat"><div class="staticon blue">${ICONS.activity}</div><small>Assigned / Active</small><b>${inProgress}</b><span>With staff teams</span></div>
      <div class="stat"><div class="staticon green">${ICONS.checkCircle}</div><small>Resolved</small><b>${resolved}</b><span>Completed</span></div>
    </div>

    <section class="panel" style="margin-top:20px">
      <div class="panelhead">
        <div>
          <h3>Incoming Student Complaints</h3>
          <p>Assign each complaint to a staff member so it appears in their Maintenance HQ.</p>
        </div>
        <button class="link" data-nav="staff">+ Manage Staff Accounts ↗</button>
      </div>

      ${state.tickets.length === 0 ? `<div class="empty">No complaints found.</div>` : state.tickets.map(c => `
        <div class="ticketrow" style="align-items:flex-start">
          <span class="ticketicon">${ICONS.wrench}</span>
          <span class="tickettext" style="flex:1">
            <b>${esc(c.title)} ${c.emergency ? '🚨' : ''}</b>
            <small>${esc(c.ticket_id)} · ${esc(categoryLabel(c.category))} · ${esc(c.location)}</small>
            <small>Student: <b>${esc(c.student_name)}</b> ${c.student_usn ? `(${esc(c.student_usn)})` : ''} · Priority: ${esc(backendPriority(c.priority))}</small>
            <small style="white-space:normal">${esc(c.description)}</small>

            <div class="admin-controls">
              <label>
                Assign Staff:
                <select class="admin-assign-select" data-id="${c.id}">
                  <option value="">-- Select Staff --</option>
                  ${state.staffList.map(s => `
                    <option value="${s.id}" ${c.assigned_staff_id === s.id ? 'selected' : ''}>
                      ${esc(s.full_name)} (${esc(s.designation || s.username)})
                    </option>
                  `).join('')}
                </select>
              </label>

              <label>
                Status:
                <select class="status-update-select" data-id="${c.id}">
                  ${['SUBMITTED', 'ASSIGNED', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'].map(st => `
                    <option value="${st}" ${c.status === st ? 'selected' : ''}>${backendStatus(st)}</option>
                  `).join('')}
                </select>
              </label>
            </div>
          </span>
          <span class="status ${statusClass(c.status)}">${esc(backendStatus(c.status))}</span>
        </div>
      `).join('')}
    </section>
  `;
}

function renderAdminStaffPage() {
  return `
    <div class="pagetitle">
      <div>
        <small class="eyebrow">ADMINISTRATION</small>
        <h1>Staff Accounts 👥</h1>
        <p>Create staff login credentials. Staff cannot self-register.</p>
      </div>
    </div>

    <div class="twocol">
      <form class="panel form" id="create-staff-form" style="max-width:none">
        <div class="section" style="margin-top:0">
          <span>+</span>
          <div>
            <b>Create New Staff Account</b>
            <small>Share the Login ID &amp; Password with your staff member.</small>
          </div>
        </div>

        <label>
          Staff Login ID / Code *
          <input name="username" placeholder="e.g. Plumber-02 or Electrician-02" required />
        </label>
        <label>
          Full Name *
          <input name="full_name" placeholder="e.g. Rajesh Kumar" required />
        </label>
        <div class="formtwo">
          <label>
            Designation / Team *
            <input name="designation" placeholder="e.g. Plumbing Team" required />
          </label>
          <label>
            Assigned Block
            <select name="hostel_block">
              <option>All Blocks</option>
              <option>Block A</option>
              <option>Block B</option>
              <option>Block C</option>
              <option>Block D</option>
            </select>
          </label>
        </div>
        <label>
          Assign Password (min 6 chars) *
          <input type="password" name="password" minlength="6" placeholder="Create staff password" required />
        </label>

        <div class="actions">
          <button class="primary" type="submit">${ICONS.plus} Create Staff Account</button>
        </div>
      </form>

      <section class="panel">
        <div class="panelhead">
          <div>
            <h3>Active Staff Directory</h3>
            <p>Available for complaint assignment.</p>
          </div>
        </div>
        ${state.staffList.length === 0 ? `<div class="empty">No staff accounts created yet.</div>` : state.staffList.map(s => `
          <div class="ticketrow">
            <span class="ticketicon">${ICONS.users}</span>
            <span class="tickettext">
              <b>${esc(s.full_name)}</b>
              <small>Login ID: <code>${esc(s.username)}</code> · ${esc(s.designation)} · ${esc(s.hostel_block)}</small>
            </span>
            <button class="secondary" data-delete-staff="${s.id}" style="padding:6px 10px;font-size:9px">Remove</button>
          </div>
        `).join('')}
      </section>
    </div>
  `;
}

// ---------------- STAFF DASHBOARD ----------------
function renderStaffDashboard() {
  const total = state.tickets.length;
  const assigned = state.tickets.filter(c => c.status === 'ASSIGNED').length;
  const inProgress = state.tickets.filter(c => c.status === 'IN_PROGRESS').length;
  const resolved = state.tickets.filter(c => c.status === 'RESOLVED' || c.status === 'CLOSED').length;

  return `
    <div class="pagetitle">
      <div>
        <small class="eyebrow">STAFF OPERATIONS · ${esc(state.user.designation || state.user.username)}</small>
        <h1>Maintenance HQ 🛠️</h1>
        <p>Complaints assigned to you by Admin (saved in PostgreSQL).</p>
      </div>
      <button class="primary" data-action="refresh-complaints">${ICONS.activity} Refresh</button>
    </div>

    <div class="stats">
      <div class="stat"><div class="staticon purple">${ICONS.ticket}</div><small>Assigned to you</small><b>${total}</b><span>Active queue</span></div>
      <div class="stat"><div class="staticon orange">${ICONS.clock}</div><small>Newly assigned</small><b>${assigned}</b><span>Ready to start</span></div>
      <div class="stat"><div class="staticon blue">${ICONS.activity}</div><small>In progress</small><b>${inProgress}</b><span>Being repaired</span></div>
      <div class="stat"><div class="staticon green">${ICONS.checkCircle}</div><small>Resolved</small><b>${resolved}</b><span>Completed</span></div>
    </div>

    <section class="panel" style="margin-top:20px">
      <div class="panelhead">
        <div>
          <h3>Your Assigned Complaints</h3>
          <p>Update progress status so students &amp; Admin see live updates.</p>
        </div>
      </div>

      ${state.tickets.length === 0 ? `<div class="empty">No complaints assigned to you yet. Check back after Admin assigns tickets.</div>` : state.tickets.map(c => `
        <div class="ticketrow" style="align-items:flex-start">
          <span class="ticketicon">${ICONS.wrench}</span>
          <span class="tickettext" style="flex:1">
            <b>${esc(c.title)} ${c.emergency ? '🚨' : ''}</b>
            <small>${esc(c.ticket_id)} · ${esc(categoryLabel(c.category))} · ${esc(c.location)}</small>
            <small>Student: ${esc(c.student_name)} ${c.student_usn ? `(${esc(c.student_usn)})` : ''} · Priority: ${esc(backendPriority(c.priority))}</small>
            <small style="white-space:normal">${esc(c.description)}</small>
            <div class="admin-controls">
              <label>
                Update status:
                <select class="status-update-select" data-id="${c.id}">
                  ${['ASSIGNED', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'].map(st => `
                    <option value="${st}" ${c.status === st ? 'selected' : ''}>${backendStatus(st)}</option>
                  `).join('')}
                </select>
              </label>
            </div>
          </span>
          <span class="status ${statusClass(c.status)}">${esc(backendStatus(c.status))}</span>
        </div>
      `).join('')}
    </section>
  `;
}

// ---------------- STUDENT DASHBOARD & PAGES ----------------
function renderDashboard() {
  if (state.user.role === 'ADMIN') return renderAdminDashboard();
  if (state.user.role === 'STAFF') return renderStaffDashboard();

  const total = state.tickets.length;
  const pending = state.tickets.filter(t => t.status !== 'RESOLVED' && t.status !== 'CLOSED').length;
  const resolved = state.tickets.filter(t => t.status === 'RESOLVED' || t.status === 'CLOSED').length;
  const urgent = state.tickets.filter(t => t.priority === 'HIGH' || t.priority === 'EMERGENCY').length;
  const joke = JOKES[state.meme];
  const latestAnn = state.announcements[0] || {
    title: 'Water supply maintenance — Block A',
    body: 'Water may be interrupted from 2 PM to 4 PM today.'
  };

  return `
    ${state.dbError ? `<div class="hint" style="background:#fff0f0;color:#c94444;border-color:#ffd3d3;margin-bottom:16px">⚠️ PostgreSQL error: ${esc(state.dbError)}</div>` : ''}

    <section class="hero">
      <div>
        <small>BMSCE HOSTEL · ${esc(state.user.usn || 'STUDENT')}</small>
        <h1>Hey ${esc(state.user.full_name.split(' ')[0])}, welcome back ✌️</h1>
        <p>Your hostel. Your lore. Your power. Let’s make campus life less chaotic.</p>
        <button data-nav="raise">${ICONS.plus} Raise a complaint</button>
      </div>
      <div class="hero-art">
        <span>🏠</span>
        <div class="float one">🎫 <b>Ticket created!</b></div>
        <div class="float two">✅ <b>Problem solved</b></div>
      </div>
    </section>

    <div class="chaosbar">
      <div>
        <span class="livepill"><i></i> LIVE HOSTEL VIBE</span>
        <b>What's the vibe today?</b>
        <small>Choose your current hostel energy. No judgement, only vibes.</small>
      </div>
      <div class="vibebtns">
        ${['Thriving ✨', 'Surviving 🫠', 'Need chai ☕', 'Full chaos 💀'].map(v => `
          <button class="${state.vibe === v ? 'chosen' : ''}" data-vibe="${esc(v)}">${esc(v)}</button>
        `).join('')}
      </div>
      <button class="buzzlink" data-nav="buzz">Enter the chaos ↗</button>
    </div>

    <div class="sectionhead">
      <div>
        <h2>Your hostel at a glance</h2>
        <p>Live snapshot from PostgreSQL.</p>
      </div>
      <button class="link" data-nav="complaints">View all tickets ↗</button>
    </div>

    <div class="stats">
      <div class="stat"><div class="staticon purple">${ICONS.ticket}</div><small>My complaints</small><b>${total}</b><span>Tracked in PostgreSQL</span></div>
      <div class="stat"><div class="staticon orange">${ICONS.clock}</div><small>Still in progress</small><b>${pending}</b><span>Needs a little love</span></div>
      <div class="stat"><div class="staticon green">${ICONS.checkCircle}</div><small>Successfully fixed</small><b>${resolved}</b><span>That's a W! 🎉</span></div>
      <div class="stat"><div class="staticon red">${ICONS.activity}</div><small>High priority</small><b>${urgent}</b><span>On the radar</span></div>
    </div>

    <div class="twocol">
      <section class="panel">
        <div class="panelhead">
          <div>
            <h3>Recent complaints</h3>
            <p>Your latest hostel side quests.</p>
          </div>
          <button class="link" data-nav="complaints">See all ↗</button>
        </div>
        ${state.tickets.slice(0, 3).map(t => `
          <button class="ticketrow" data-ticket="${t.id}">
            <span class="ticketicon">${ICONS.wrench}</span>
            <span class="tickettext">
              <b>${esc(t.title)}</b>
              <small>${esc(t.ticket_id)} · ${esc(t.block_name)} · ${esc(t.assigned_team)}</small>
            </span>
            <span class="status ${statusClass(t.status)}">${esc(backendStatus(t.status))}</span>
          </button>
        `).join('') || `<div class="empty">No complaints yet. Raise one whenever something breaks!</div>`}
      </section>

      <section class="panel mood">
        <div class="panelhead">
          <div>
            <h3>Hostel mood check</h3>
            <p>A little laugh between the chaos.</p>
          </div>
          <span class="tag purple">DAILY DOSE</span>
        </div>
        <div class="meme">${joke[2]}</div>
        <b>${esc(joke[0])}</b>
        <p>${esc(joke[1])}</p>
        <div class="memefoot">
          <small>${state.meme + 1} / ${JOKES.length}</small>
          <button data-action="next-meme">Next mood ↗</button>
        </div>
      </section>
    </div>

    <div class="bottomcards">
      <button class="announce" data-nav="announcements">
        ${ICONS.megaphone}
        <span>
          <b>${esc(latestAnn.title)}</b>
          <small>${esc(latestAnn.body)}</small>
        </span>
        ↗
      </button>
      <div class="xp">
        <small>COMMUNITY XP</small>
        <b>Helpful human ⭐ <span>LVL 0${Math.floor(state.xp / 100) + 1}</span></b>
        <div class="progress"><i style="width:${Math.min(100, ((state.xp % 300) / 300) * 100)}%"></i></div>
        <small>${state.xp} XP · ${300 - (state.xp % 300)} XP to next level</small>
      </div>
    </div>

    <div class="footerline">${ICONS.sparkles} Built for hostel life. Powered by student energy.</div>
  `;
}

function renderBuzz() {
  return `
    <div class="pagetitle">
      <div>
        <small class="eyebrow">THE HOSTEL GROUP CHAT, BUT USEFUL</small>
        <h1>Hostel Buzz 🍿</h1>
        <p>The tea, the memes, the tiny wins. Keep it kind; keep it chaotic.</p>
      </div>
      ${state.user.role === 'STUDENT' ? `<button class="primary" data-nav="raise">${ICONS.plus} Report an actual issue</button>` : ''}
    </div>

    <div class="buzzgrid">
      <section class="panel pollcard">
        <span class="tag purple">TODAY'S UNOFFICIAL POLL</span>
        <h2>What's the biggest hostel villain? 👀</h2>
        <p>Cast your vote. The people deserve answers.</p>
        ${POLL_OPTIONS.map((opt, i) => `
          <button class="polloption ${state.poll === i ? 'picked' : ''}" data-poll="${i}">
            <span>${esc(opt)}</span>
            ${state.poll === i ? '<b>✓ Your vote</b>' : ''}
          </button>
        `).join('')}
        <small>${state.poll < 0 ? 'One vote per session.' : 'Vote recorded! Democracy has entered the chat.'}</small>
      </section>

      <section class="panel questcard">
        <span class="tag green">DAILY SIDE QUEST</span>
        <div class="questemoji">🦸</div>
        <h2>Be the hostel hero</h2>
        <p>Help make the hostel less chaotic. Complete a tiny good deed.</p>
        <ul>
          <li>Share an accurate issue location</li>
          <li>Attach a useful photo</li>
          <li>Confirm when a fix actually works</li>
        </ul>
        <button class="primary wide" data-action="claim-xp" ${state.claimed ? 'disabled' : ''}>
          ${state.claimed ? 'Quest completed ✓' : 'Claim +20 XP'}
        </button>
      </section>
    </div>

    <section class="panel feedpanel">
      <div class="panelhead">
        <div>
          <h3>Hostel group chat energy 💬</h3>
          <p>Share a harmless hostel moment. Saved to PostgreSQL!</p>
        </div>
        <span class="tag orange">COMMUNITY FEED</span>
      </div>

      <form class="buzzcomposer" id="buzz-form">
        <textarea id="buzz-input" maxlength="180" placeholder="Drop a wholesome hostel update… (180 characters max)">${esc(state.buzzDraft)}</textarea>
        <div>
          <small id="buzz-count">${state.buzzDraft.length}/180 · Be nice. No doxxing, no bullying.</small>
          <button class="primary" type="submit">${ICONS.send} Post to the buzz</button>
        </div>
      </form>

      <div class="buzzposts">
        ${state.buzzPosts.map(post => {
          const liked = state.likedPosts.has(post.id);
          return `
            <article class="buzzpost">
              <div class="postemoji">${esc(post.emoji)}</div>
              <div class="postbody">
                <div class="postmeta">
                  <b>${esc(post.author)}</b>
                  <span>${esc(post.tag)}</span>
                </div>
                <p>${esc(post.text)}</p>
                <button class="${liked ? 'liked' : ''}" data-like="${post.id}">
                  ${liked ? '❤️' : '🤍'} ${post.likes} · Send good vibes
                </button>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

function renderComplaints() {
  const q = state.query.toLowerCase();
  const filtered = state.tickets.filter(t =>
    `${t.title} ${t.ticket_id} ${t.category} ${t.status} ${t.block_name} ${t.assigned_team}`.toLowerCase().includes(q)
  );

  return `
    <div class="pagetitle">
      <div>
        <small class="eyebrow">YOUR TICKETS</small>
        <h1>${state.user.role === 'ADMIN' ? 'All Complaints 🎫' : 'My complaints 🎫'}</h1>
        <p>Track status, admin assignment, and maintenance progress.</p>
      </div>
      ${state.user.role === 'STUDENT' ? `<button class="primary" data-nav="raise">${ICONS.plus} New complaint</button>` : ''}
    </div>

    <div class="search">
      ${ICONS.search}
      <input id="search-input" placeholder="Search ticket, issue, team or category..." value="${esc(state.query)}" />
    </div>

    <div class="panel list">
      ${filtered.length ? filtered.map(t => `
        <button class="listrow" data-ticket="${t.id}">
          <div>
            <b>${esc(t.title)}</b>
            <small>${esc(t.ticket_id)} · ${esc(categoryLabel(t.category))} · ${esc(t.block_name)} · ${esc(t.assigned_team)}</small>
          </div>
          <span class="status ${statusClass(t.status)}">${esc(backendStatus(t.status))}</span>
          ${ICONS.arrowUpRight}
        </button>
      `).join('') : `<div class="empty">No tickets found. 🙂</div>`}
    </div>

    <div class="hint">${ICONS.sparkles} All tickets are loaded live from PostgreSQL.</div>
  `;
}

function renderRaise() {
  const f = state.form;
  return `
    <div class="pagetitle">
      <div>
        <small class="eyebrow">LET'S FIX THAT</small>
        <h1>Raise a complaint 🛠️</h1>
        <p>Your complaint goes straight to the Hostel Admin for staff assignment.</p>
      </div>
    </div>

    <form class="panel form" id="raise-form">
      <div class="section">
        <span>01</span>
        <div>
          <b>What's going on?</b>
          <small>Give your issue a clear title and category.</small>
        </div>
      </div>

      <label>
        Complaint title *
        <input name="title" value="${esc(f.title)}" placeholder="e.g. Bathroom tap is leaking" required />
      </label>

      <div class="formtwo">
        <label>
          Category
          <select name="category">
            ${['Plumbing', 'Electrical', 'Internet', 'Cleaning', 'Furniture', 'Security', 'Other'].map(c => `
              <option ${f.category === c ? 'selected' : ''}>${c}</option>
            `).join('')}
          </select>
        </label>
        <label>
          Priority
          <select name="priority">
            ${['Low', 'Medium', 'High', 'Critical'].map(p => `
              <option ${f.priority === p ? 'selected' : ''}>${p}</option>
            `).join('')}
          </select>
        </label>
      </div>

      <label>
        Describe the issue *
        <textarea name="description" rows="4" placeholder="Where is it happening? When did you notice it?" required>${esc(f.description)}</textarea>
      </label>

      <div class="duplicate">
        ${ICONS.sparkles}
        <span>
          <b>Smart duplicate check</b>
          <small>We'll check PostgreSQL for similar open complaints in this area.</small>
        </span>
        <button type="button" data-action="check-duplicate">Check now</button>
      </div>

      <div class="section">
        <span>02</span>
        <div>
          <b>Where is it happening?</b>
          <small>Help the maintenance team find the spot.</small>
        </div>
      </div>

      <div class="formtwo">
        <label>
          Hostel block
          <select name="block">
            ${['Block A', 'Block B', 'Block C', 'Block D'].map(b => `
              <option ${f.block === b ? 'selected' : ''}>${b}</option>
            `).join('')}
          </select>
        </label>
        <label>
          Room / location
          <input name="room" value="${esc(f.room)}" />
        </label>
      </div>

      <div class="section">
        <span>03</span>
        <div>
          <b>Show us the issue 📸</b>
          <small>A photo helps us understand it faster.</small>
        </div>
      </div>

      <label class="upload">
        <input type="file" accept="image/*" id="photo-input" />
        ${f.photo ? `<img src="${f.photo}" alt="Preview" />` : `
          ${ICONS.imagePlus}
          <b>Click to upload a photo</b>
          <small>PNG or JPG · attached to your ticket</small>
        `}
      </label>

      <div class="actions">
        <button type="button" class="secondary" data-nav="dashboard">Cancel</button>
        <button class="primary" type="submit">${ICONS.send} Submit complaint</button>
      </div>
    </form>
  `;
}

function renderQR() {
  return `
    <div class="pagetitle">
      <div>
        <small class="eyebrow">LOCATION SHORTCUT</small>
        <h1>Scan &amp; report 📍</h1>
        <p>Skip the typing. Let the location do the talking.</p>
      </div>
    </div>

    <div class="panel qrpanel">
      <div class="qrart">
        ${ICONS.qrLarge}
        <span>SCAN ME</span>
      </div>
      <div>
        <small class="eyebrow">DEMO SCANNER</small>
        <h2>Point. Scan. Sorted.</h2>
        <p>Choose a sample QR location below to pre-fill your complaint form.</p>
        <label>
          Choose sample QR location
          <select id="qr-select">
            ${QR_LOCATIONS.map(x => `<option ${state.qr === x ? 'selected' : ''}>${esc(x)}</option>`).join('')}
          </select>
        </label>
        <button class="primary wide" data-action="use-qr">${ICONS.mapPin} Use this location</button>
      </div>
    </div>
  `;
}

function renderAnnouncements() {
  return `
    <div class="pagetitle">
      <div>
        <small class="eyebrow">HOSTEL BULLETIN</small>
        <h1>The notice board 📢</h1>
        <p>Important updates, minus the random WhatsApp forwards.</p>
      </div>
    </div>

    <div class="annlist">
      ${state.announcements.map(a => `
        <div class="panel ann">
          <div class="annicon ${esc(a.tone)}">${ICONS.megaphone}</div>
          <div>
            <span class="tag ${esc(a.tone)}">${esc(a.tag)}</span>
            <h3>${esc(a.title)}</h3>
            <p>${esc(a.body)}</p>
          </div>
          <small>Today</small>
        </div>
      `).join('')}
    </div>
  `;
}

function renderEmergency() {
  return `
    <div class="pagetitle">
      <div>
        <small class="eyebrow">URGENT ASSISTANCE</small>
        <h1>Need help right now? 🚨</h1>
        <p>For serious safety or facility issues, alert the hostel team.</p>
      </div>
    </div>

    <div class="emergwarn">
      ${ICONS.alertTriangle}
      <div>
        <b>Immediate danger?</b>
        <p>Do not wait for an app response. Contact hostel security / warden or emergency services directly.</p>
      </div>
    </div>

    <form class="panel form" id="emergency-form">
      <div class="section">
        <span>!</span>
        <div>
          <b>Report an emergency</b>
          <small>This will be marked Emergency in PostgreSQL for urgent Admin action.</small>
        </div>
      </div>

      <label>
        Emergency type
        <select id="emergency-type">
          ${['Electrical sparks', 'Major water leakage', 'Gas leakage', 'Security concern', 'Other urgent issue'].map(x => `
            <option ${state.emergency === x ? 'selected' : ''}>${esc(x)}</option>
          `).join('')}
        </select>
      </label>

      <label>
        What is happening?
        <textarea id="emergency-details" rows="4" placeholder="Tell us the location and what is happening...">${esc(state.emergencyDetails)}</textarea>
      </label>

      <button class="danger wide" type="submit">${ICONS.shieldAlert} Send emergency report</button>
    </form>
  `;
}

function renderTicketDetail() {
  const t = state.tickets.find(x => x.id === state.selectedTicketId) || state.tickets[0];
  if (!t) {
    return `<button class="back" data-nav="complaints">← Back</button><div class="panel empty">Ticket not found.</div>`;
  }

  return `
    <button class="back" data-nav="complaints">← Back to complaints</button>
    <div class="tickethead">
      <div>
        <small class="eyebrow">TICKET ${esc(t.ticket_id)}</small>
        <h1>${esc(t.title)}</h1>
        <p>${esc(categoryLabel(t.category))} · ${esc(t.block_name)} · ${esc(t.room)}</p>
      </div>
      <span class="status ${statusClass(t.status)}">${esc(backendStatus(t.status))}</span>
    </div>

    <div class="ticketdetail">
      <section class="panel form">
        <h3>Issue description</h3>
        <p>${esc(t.description)}</p>
        <hr />
        <h3>Photo evidence</h3>
        ${t.photo_url ? `<img class="evidence" src="${t.photo_url}" alt="Issue" />` : `<div class="empty">No photo attached to this ticket.</div>`}
        <hr />
        <h3>Progress timeline</h3>
        <div class="timeline">
          ${(t.updates || []).map((u, i) => `
            <div>
              <i></i>
              <b>${esc(u)}</b>
              <small>${i === 0 ? 'Logged' : 'Status update'}</small>
            </div>
          `).join('')}
        </div>
        ${t.status === 'RESOLVED' ? `
          <button class="primary" style="margin-top:18px" data-action="confirm-resolution">
            ${ICONS.checkCircle} Confirm resolution
          </button>
        ` : ''}
      </section>

      <aside class="panel assign">
        <small class="eyebrow">ASSIGNED TEAM / STAFF</small>
        <div class="teamicon">${ICONS.wrench}</div>
        <h3>${esc(t.assigned_staff_name || t.assigned_team)}</h3>
        <p>${esc(t.assigned_team)}</p>
        <hr />
        <p>Priority <b>${esc(backendPriority(t.priority))}</b></p>
        <p>Target response <b>${t.priority === 'EMERGENCY' ? 'Immediate' : 'Within SLA'}</b></p>
        <p>Ticket status <b>${esc(backendStatus(t.status))}</b></p>
      </aside>
    </div>
  `;
}

function renderAssistant() {
  return `
    <button class="assistantfab" data-action="toggle-assistant">
      ${ICONS.sparkles} Ask Flow
    </button>
    ${state.assistant ? `
      <div class="assistantbox">
        <div class="assistanthead">
          <div>
            <b>✨ Flow Assistant (Gemini AI)</b>
            <small>Ask anything about Hostel Flow</small>
          </div>
          <button data-action="close-assistant">${ICONS.x}</button>
        </div>

        <div class="chatthread" id="chat-thread">
          ${state.chatMessages.map(m => `
            <div class="chatbubble ${m.role === 'user' ? 'user' : 'answer'}">${esc(m.text)}</div>
          `).join('')}
          ${state.chatLoading ? `<div class="chatbubble answer">Thinking… ✨</div>` : ''}
        </div>

        <div class="quick">
          <button data-quick="How do I track my complaint?">Track a ticket</button>
          <button data-quick="How does QR reporting work?">QR reporting</button>
          <button data-quick="How do I report an emergency?">Emergency help</button>
        </div>

        <form id="chat-form">
          <input id="chat-input" value="${esc(state.chatInput)}" placeholder="Ask Flow something..." />
          <button type="submit" ${state.chatLoading ? 'disabled' : ''}>${ICONS.send}</button>
        </form>
      </div>
    ` : ''}
  `;
}

function renderPage() {
  if (state.loading) {
    return `<div class="panel empty">Loading Hostel Flow from PostgreSQL...</div>`;
  }
  if (state.page === 'staff' && state.user.role === 'ADMIN') return renderAdminStaffPage();
  switch (state.page) {
    case 'buzz': return renderBuzz();
    case 'complaints': return renderComplaints();
    case 'raise': return renderRaise();
    case 'qr': return renderQR();
    case 'announcements': return renderAnnouncements();
    case 'emergency': return renderEmergency();
    case 'ticket': return renderTicketDetail();
    default: return renderDashboard();
  }
}

function render() {
  const root = document.getElementById('app');

  if (!state.user) {
    root.className = '';
    root.innerHTML = `
      ${state.showLanding ? renderLandingPage() : renderAuthPage()}
      ${state.showLanding ? renderAssistant() : ''}
      ${state.toast ? `<div class="toast">${ICONS.checkCircle} ${esc(state.toast)}</div>` : ''}
    `;
    bindLandingAndAuthEvents();
    const thread = document.getElementById('chat-thread');
    if (thread) thread.scrollTop = thread.scrollHeight;
    return;
  }

  root.className = 'shell';
  root.innerHTML = `
    ${renderSidebar()}
    <main>
      ${renderHeader()}
      <div class="content">
        ${renderPage()}
      </div>
    </main>
    ${renderAssistant()}
    ${state.toast ? `<div class="toast">${ICONS.checkCircle} ${esc(state.toast)}</div>` : ''}
  `;
  bindAppEvents();
  const thread = document.getElementById('chat-thread');
  if (thread) thread.scrollTop = thread.scrollHeight;
}

function bindLandingAndAuthEvents() {
  document.querySelectorAll('[data-goauth]').forEach(btn => {
    btn.onclick = () => {
      state.authTab = btn.dataset.goauth || 'login';
      state.showLanding = false;
      state.authError = '';
      render();
    };
  });

  document.querySelectorAll('[data-action="back-landing"]').forEach(btn => {
    btn.onclick = () => {
      state.showLanding = true;
      state.authError = '';
      render();
    };
  });

  document.querySelectorAll('[data-action="open-assistant"]').forEach(btn => {
    btn.onclick = () => { state.assistant = true; render(); };
  });
  document.querySelectorAll('[data-action="close-assistant"]').forEach(btn => {
    btn.onclick = () => { state.assistant = false; render(); };
  });
  document.querySelectorAll('[data-action="toggle-assistant"]').forEach(btn => {
    btn.onclick = () => { state.assistant = !state.assistant; render(); };
  });
  document.querySelectorAll('[data-quick]').forEach(el => {
    el.onclick = () => sendChatMessage(el.dataset.quick);
  });
  const chatForm = document.getElementById('chat-form');
  if (chatForm) {
    const chatInput = document.getElementById('chat-input');
    if (chatInput) chatInput.oninput = () => { state.chatInput = chatInput.value; };
    chatForm.onsubmit = (e) => { e.preventDefault(); sendChatMessage(state.chatInput); };
  }

  document.querySelectorAll('[data-authtab]').forEach(btn => {
    btn.onclick = () => {
      state.authTab = btn.dataset.authtab;
      state.authError = '';
      render();
    };
  });

  document.querySelectorAll('[data-loginrole]').forEach(btn => {
    btn.onclick = () => {
      state.loginRole = btn.dataset.loginrole;
      state.authError = '';
      render();
    };
  });

  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.onsubmit = async (e) => {
      e.preventDefault();
      state.authError = '';
      state.authBusy = true;
      const fd = new FormData(loginForm);
      render();
      try {
        const res = await api('/api/auth/login', {
          method: 'POST',
          body: JSON.stringify({
            role: state.loginRole,
            identifier: fd.get('identifier'),
            password: fd.get('password')
          })
        });
        state.token = res.token;
        state.user = res.user;
        localStorage.setItem('hf_token', res.token);
        state.page = 'dashboard';
        await loadWorkspaceData();
        say(`Welcome, ${res.user.full_name}!`);
      } catch (err) {
        state.authError = err.message;
      } finally {
        state.authBusy = false;
        render();
      }
    };
  }

  const regForm = document.getElementById('register-form');
  if (regForm) {
    regForm.onsubmit = async (e) => {
      e.preventDefault();
      state.authError = '';
      state.authBusy = true;
      const fd = new FormData(regForm);
      render();
      try {
        const res = await api('/api/auth/register', {
          method: 'POST',
          body: JSON.stringify({
            full_name: fd.get('full_name'),
            usn: fd.get('usn'),
            hostel_block: fd.get('hostel_block'),
            room_number: fd.get('room_number'),
            password: fd.get('password')
          })
        });
        state.token = res.token;
        state.user = res.user;
        localStorage.setItem('hf_token', res.token);
        state.page = 'dashboard';
        await loadWorkspaceData();
        say(`Account created for USN ${res.user.usn}! 🎉`);
      } catch (err) {
        state.authError = err.message;
      } finally {
        state.authBusy = false;
        render();
      }
    };
  }
}

async function sendChatMessage(text) {
  const msg = text.trim();
  if (!msg || state.chatLoading) return;
  state.chatMessages.push({ role: 'user', text: msg });
  state.chatInput = '';
  state.chatLoading = true;
  render();

  try {
    const data = await api('/api/chat', {
      method: 'POST',
      body: JSON.stringify({ message: msg })
    });
    state.chatMessages.push({ role: 'bot', text: data.reply });
  } catch (err) {
    state.chatMessages.push({ role: 'bot', text: `Oops: ${err.message}` });
  } finally {
    state.chatLoading = false;
    render();
  }
}

function bindAppEvents() {
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.onclick = () => {
      state.page = el.dataset.nav;
      state.mobile = false;
      render();
    };
  });

  document.querySelectorAll('[data-ticket]').forEach(el => {
    el.onclick = () => {
      state.selectedTicketId = Number(el.dataset.ticket);
      state.page = 'ticket';
      render();
    };
  });

  document.querySelectorAll('[data-vibe]').forEach(el => {
    el.onclick = () => {
      state.vibe = el.dataset.vibe;
      say('Vibe submitted. The hostel has been informed 😂');
    };
  });

  document.querySelectorAll('[data-poll]').forEach(el => {
    el.onclick = () => {
      state.poll = Number(el.dataset.poll);
      say('Vote locked in. Democracy has entered the chat 🗳️');
    };
  });

  document.querySelectorAll('[data-like]').forEach(el => {
    el.onclick = async () => {
      const id = Number(el.dataset.like);
      const unlike = state.likedPosts.has(id);
      try {
        const updated = await api(`/api/buzz/${id}/like`, {
          method: 'POST',
          body: JSON.stringify({ unlike })
        });
        if (unlike) state.likedPosts.delete(id);
        else state.likedPosts.add(id);
        state.buzzPosts = state.buzzPosts.map(p => p.id === id ? updated : p);
        render();
      } catch (err) {
        say(err.message);
      }
    };
  });

  document.querySelectorAll('[data-quick]').forEach(el => {
    el.onclick = () => sendChatMessage(el.dataset.quick);
  });

  // Admin: Assign complaint to Staff
  document.querySelectorAll('.admin-assign-select').forEach(sel => {
    sel.onchange = async () => {
      if (!sel.value) return;
      const id = sel.dataset.id;
      try {
        const updated = await api(`/api/complaints/${id}/assign`, {
          method: 'PATCH',
          body: JSON.stringify({ staff_id: Number(sel.value) })
        });
        state.tickets = state.tickets.map(t => t.id === updated.id ? updated : t);
        say(`Assigned ${updated.ticket_id} to ${updated.assigned_staff_name} ✅`);
      } catch (err) {
        say(`Assignment failed: ${err.message}`);
      }
    };
  });

  // Admin / Staff: Update complaint status
  document.querySelectorAll('.status-update-select').forEach(sel => {
    sel.onchange = async () => {
      const id = sel.dataset.id;
      try {
        const updated = await api(`/api/complaints/${id}/status`, {
          method: 'PATCH',
          body: JSON.stringify({ status: sel.value })
        });
        state.tickets = state.tickets.map(t => t.id === updated.id ? updated : t);
        say('Complaint status updated in PostgreSQL! ✅');
      } catch (err) {
        say(`Status update failed: ${err.message}`);
      }
    };
  });

  // Admin: Create Staff Account
  const staffForm = document.getElementById('create-staff-form');
  if (staffForm) {
    staffForm.onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(staffForm);
      try {
        const created = await api('/api/staff', {
          method: 'POST',
          body: JSON.stringify({
            username: fd.get('username'),
            full_name: fd.get('full_name'),
            designation: fd.get('designation'),
            hostel_block: fd.get('hostel_block'),
            password: fd.get('password')
          })
        });
        state.staffList.unshift(created);
        staffForm.reset();
        say(`Staff account created! Login ID: ${created.username} ✅`);
      } catch (err) {
        say(err.message);
      }
    };
  }

  document.querySelectorAll('[data-delete-staff]').forEach(btn => {
    btn.onclick = async () => {
      const id = Number(btn.dataset.deleteStaff);
      try {
        await api(`/api/staff/${id}`, { method: 'DELETE' });
        state.staffList = state.staffList.filter(s => s.id !== id);
        say('Staff account removed.');
      } catch (err) {
        say(err.message);
      }
    };
  });

  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.oninput = () => {
      state.query = searchInput.value;
      const pos = searchInput.selectionStart;
      render();
      const el = document.getElementById('search-input');
      if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    };
  }

  const buzzInput = document.getElementById('buzz-input');
  if (buzzInput) {
    buzzInput.oninput = () => {
      state.buzzDraft = buzzInput.value;
      const counter = document.getElementById('buzz-count');
      if (counter) counter.textContent = `${state.buzzDraft.length}/180 · Be nice. No doxxing, no bullying.`;
    };
  }

  const buzzForm = document.getElementById('buzz-form');
  if (buzzForm) {
    buzzForm.onsubmit = async (e) => {
      e.preventDefault();
      if (!state.buzzDraft.trim()) return;
      try {
        const post = await api('/api/buzz', {
          method: 'POST',
          body: JSON.stringify({ text: state.buzzDraft.trim(), emoji: '✨' })
        });
        state.buzzPosts.unshift(post);
        state.buzzDraft = '';
        say('Posted! Your hostel lore is now live ✨');
      } catch (err) {
        say(err.message);
      }
    };
  }

  const raiseForm = document.getElementById('raise-form');
  if (raiseForm) {
    raiseForm.querySelectorAll('input:not([type=file]), select, textarea').forEach(input => {
      input.oninput = () => { state.form[input.name] = input.value; };
    });

    const photoInput = document.getElementById('photo-input');
    if (photoInput) {
      photoInput.onchange = () => {
        const file = photoInput.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => { state.form.photo = String(reader.result || ''); render(); };
        reader.readAsDataURL(file);
      };
    }

    raiseForm.onsubmit = async (e) => {
      e.preventDefault();
      if (!state.form.title.trim() || !state.form.description.trim()) {
        say('Please add a title and describe the issue 🙂');
        return;
      }
      try {
        const created = await api('/api/complaints', {
          method: 'POST',
          body: JSON.stringify({
            title: state.form.title.trim(),
            category: categoryCode(state.form.category),
            description: state.form.description.trim(),
            block_name: state.form.block,
            room: state.form.room.trim() || 'General',
            priority: priorityCode(state.form.priority),
            emergency: false,
            photo_url: state.form.photo || ''
          })
        });
        state.tickets.unshift(created);
        state.selectedTicketId = created.id;
        state.form = { title: '', category: 'Plumbing', block: state.user.hostel_block || 'Block A', room: state.user.room_number || '205', priority: 'Medium', description: '', photo: '' };
        state.page = 'ticket';
        say(`Complaint submitted to Admin! Ticket: ${created.ticket_id} 🎉`);
      } catch (err) {
        say(`Could not submit complaint: ${err.message}`);
      }
    };
  }

  const qrSelect = document.getElementById('qr-select');
  if (qrSelect) qrSelect.onchange = () => { state.qr = qrSelect.value; };

  const emergForm = document.getElementById('emergency-form');
  if (emergForm) {
    const typeEl = document.getElementById('emergency-type');
    const detailsEl = document.getElementById('emergency-details');
    if (typeEl) typeEl.onchange = () => { state.emergency = typeEl.value; };
    if (detailsEl) detailsEl.oninput = () => { state.emergencyDetails = detailsEl.value; };

    emergForm.onsubmit = async (e) => {
      e.preventDefault();
      const cat = state.emergency.toLowerCase().includes('electrical')
        ? 'ELECTRICAL'
        : state.emergency.toLowerCase().includes('water')
          ? 'PLUMBING'
          : 'OTHER';
      try {
        const created = await api('/api/complaints', {
          method: 'POST',
          body: JSON.stringify({
            title: state.emergency,
            category: cat,
            description: state.emergencyDetails.trim() || 'Emergency assistance requested.',
            block_name: state.user.hostel_block || 'Block A',
            room: state.user.room_number || 'Emergency location',
            priority: 'EMERGENCY',
            emergency: true
          })
        });
        state.tickets.unshift(created);
        state.selectedTicketId = created.id;
        state.emergencyDetails = '';
        state.page = 'ticket';
        say(`Emergency report sent! Ticket: ${created.ticket_id}. Contact hostel security too.`);
      } catch (err) {
        say(`Could not send emergency report: ${err.message}`);
      }
    };
  }

  const chatForm = document.getElementById('chat-form');
  if (chatForm) {
    const chatInput = document.getElementById('chat-input');
    if (chatInput) chatInput.oninput = () => { state.chatInput = chatInput.value; };
    chatForm.onsubmit = (e) => { e.preventDefault(); sendChatMessage(state.chatInput); };
  }

  document.querySelectorAll('[data-action]').forEach(btn => {
    btn.onclick = async () => {
      const action = btn.dataset.action;
      if (action === 'logout') logout();
      else if (action === 'open-mobile') { state.mobile = true; render(); }
      else if (action === 'close-mobile') { state.mobile = false; render(); }
      else if (action === 'toggle-notice') { state.notice = !state.notice; render(); }
      else if (action === 'open-assistant') { state.assistant = true; render(); }
      else if (action === 'close-assistant') { state.assistant = false; render(); }
      else if (action === 'toggle-assistant') { state.assistant = !state.assistant; render(); }
      else if (action === 'next-meme') { state.meme = (state.meme + 1) % JOKES.length; render(); }
      else if (action === 'claim-xp') {
        state.claimed = true;
        state.xp += 20;
        say('+20 XP unlocked. Main character energy! ⭐');
      }
      else if (action === 'use-qr') {
        const [block, room] = state.qr.split(' · ');
        state.form.block = block;
        state.form.room = room;
        state.page = 'raise';
        say('Location added to your complaint form! 📍');
      }
      else if (action === 'confirm-resolution') {
        say('Resolution verified. W energy! 🎉');
      }
      else if (action === 'refresh-complaints') {
        await loadWorkspaceData();
        render();
        say('Refreshed from PostgreSQL ✅');
      }
      else if (action === 'check-duplicate') {
        try {
          const res = await api('/api/complaints/check-duplicate', {
            method: 'POST',
            body: JSON.stringify({
              block_name: state.form.block,
              category: state.form.category,
              title: state.form.title
            })
          });
          if (res.matches?.length) {
            const m = res.matches[0];
            say(`Possible match: ${m.ticket_id} · ${m.title} (${m.block_name}). You can still submit if different.`);
          } else {
            say('No similar open complaints found in this block! ✅');
          }
        } catch (err) {
          say(err.message);
        }
      }
    };
  });
}

boot();
