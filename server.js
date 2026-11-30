require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getPool, initDatabase } = require('./db');

const app = express();
const PORT = Number(process.env.PORT || 3000);
const JWT_SECRET = process.env.JWT_SECRET || 'hostel-flow-dev-secret-change-me';

app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use(express.static(path.join(__dirname, 'public')));

function parseUpdates(raw) {
  try {
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : ['Complaint submitted'];
  } catch {
    return ['Complaint submitted'];
  }
}

function formatComplaint(row) {
  return {
    id: row.id,
    ticket_id: row.ticket_id,
    student_id: row.student_id,
    student_name: row.student_name,
    student_usn: row.student_usn || '',
    title: row.title,
    category: row.category,
    description: row.description,
    location: row.location,
    block_name: row.block_name,
    room: row.room,
    priority: row.priority,
    status: row.status,
    emergency: Boolean(row.emergency),
    assigned_staff_id: row.assigned_staff_id,
    assigned_staff_name: row.assigned_staff_name || '',
    assigned_team: row.assigned_team,
    updates: parseUpdates(row.updates_json),
    photo_url: row.photo_url || '',
    created_at: row.created_at,
    updated_at: row.updated_at
  };
}

function signToken(user) {
  return jwt.sign(
    {
      id: user.id,
      username: user.username,
      role: user.role,
      full_name: user.full_name,
      usn: user.usn || null,
      designation: user.designation || null
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

function sanitizeUser(user) {
  return {
    id: user.id,
    username: user.username,
    full_name: user.full_name,
    role: user.role,
    usn: user.usn || null,
    designation: user.designation || null,
    hostel_block: user.hostel_block || 'Block A',
    room_number: user.room_number || ''
  };
}

function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token) {
    return res.status(401).json({ error: 'Authentication required. Please log in.' });
  }
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Session expired or invalid. Please log in again.' });
  }
}

function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'You do not have permission for this action.' });
    }
    next();
  };
}

// Health check for Render
app.get('/api/health', async (_req, res) => {
  try {
    const db = getPool();
    await db.query('SELECT 1');
    res.json({ ok: true, database: 'connected' });
  } catch (err) {
    res.status(503).json({ ok: false, database: 'disconnected', error: err.message });
  }
});

// Unified Login (Student by USN, Staff by Designation/ID, Admin by 'Mohan')
app.post('/api/auth/login', async (req, res) => {
  try {
    const { role, identifier, password } = req.body || {};
    const cleanRole = String(role || '').toUpperCase();
    const cleanId = String(identifier || '').trim();

    if (!['STUDENT', 'STAFF', 'ADMIN'].includes(cleanRole)) {
      return res.status(400).json({ error: 'Please select a valid designation (Student, Staff, or Admin).' });
    }
    if (!cleanId || !password) {
      return res.status(400).json({ error: 'ID / USN and password are required.' });
    }

    const db = getPool();
    let result;

    if (cleanRole === 'STUDENT') {
      result = await db.query(
        "SELECT * FROM users WHERE role = 'STUDENT' AND (UPPER(usn) = UPPER($1) OR UPPER(username) = UPPER($1)) LIMIT 1",
        [cleanId]
      );
    } else if (cleanRole === 'ADMIN') {
      result = await db.query(
        "SELECT * FROM users WHERE role = 'ADMIN' AND username = $1 LIMIT 1",
        [cleanId]
      );
    } else {
      result = await db.query(
        "SELECT * FROM users WHERE role = 'STAFF' AND (LOWER(username) = LOWER($1) OR LOWER(designation) = LOWER($1)) LIMIT 1",
        [cleanId]
      );
    }

    const user = result.rows[0];
    if (!user) {
      return res.status(401).json({ error: `Invalid ${cleanRole.toLowerCase()} credentials.` });
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'Incorrect password.' });
    }

    const token = signToken(user);
    res.json({ token, user: sanitizeUser(user) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Student-only Registration (1 account per USN)
app.post('/api/auth/register', async (req, res) => {
  try {
    const { full_name, usn, password, hostel_block = 'Block A', room_number = '205' } = req.body || {};
    const cleanName = String(full_name || '').trim();
    const cleanUsn = String(usn || '').trim().toUpperCase();

    if (!cleanName || !cleanUsn || !password) {
      return res.status(400).json({ error: 'Full name, USN, and password are required.' });
    }
    if (String(password).length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' });
    }

    const db = getPool();
    const existing = await db.query(
      'SELECT id FROM users WHERE UPPER(usn) = $1 OR UPPER(username) = $1 LIMIT 1',
      [cleanUsn]
    );
    if (existing.rows.length > 0) {
      return res.status(409).json({
        error: `An account with USN "${cleanUsn}" already exists. Only one account per USN is allowed.`
      });
    }

    const hash = await bcrypt.hash(password, 10);
    const inserted = await db.query(
      `INSERT INTO users (username, password_hash, full_name, role, usn, hostel_block, room_number)
       VALUES ($1, $2, $3, 'STUDENT', $4, $5, $6)
       RETURNING *`,
      [cleanUsn, hash, cleanName, cleanUsn, hostel_block, room_number]
    );

    const user = inserted.rows[0];
    const token = signToken(user);
    res.status(201).json({ token, user: sanitizeUser(user) });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'An account with this USN already exists.' });
    }
    res.status(500).json({ error: err.message });
  }
});

// Current authenticated user
app.get('/api/auth/me', requireAuth, async (req, res) => {
  try {
    const db = getPool();
    const result = await db.query('SELECT * FROM users WHERE id = $1 LIMIT 1', [req.user.id]);
    if (!result.rows.length) {
      return res.status(401).json({ error: 'User no longer exists.' });
    }
    res.json({ user: sanitizeUser(result.rows[0]) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: List Staff accounts
app.get('/api/staff', requireAuth, requireRole('ADMIN'), async (_req, res) => {
  try {
    const db = getPool();
    const result = await db.query(
      "SELECT id, username, full_name, designation, hostel_block, created_at FROM users WHERE role = 'STAFF' ORDER BY id DESC"
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: Create Staff account (Staff cannot self-register)
app.post('/api/staff', requireAuth, requireRole('ADMIN'), async (req, res) => {
  try {
    const { username, full_name, designation, password, hostel_block = 'All Blocks' } = req.body || {};
    const cleanUsername = String(username || '').trim();
    const cleanName = String(full_name || '').trim();
    const cleanDesignation = String(designation || '').trim();

    if (!cleanUsername || !cleanName || !cleanDesignation || !password) {
      return res.status(400).json({ error: 'Staff Login ID, Full Name, Designation, and Password are required.' });
    }
    if (String(password).length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' });
    }

    const db = getPool();
    const hash = await bcrypt.hash(password, 10);
    const result = await db.query(
      `INSERT INTO users (username, password_hash, full_name, role, designation, hostel_block, room_number)
       VALUES ($1, $2, $3, 'STAFF', $4, $5, 'HQ')
       RETURNING id, username, full_name, designation, hostel_block, created_at`,
      [cleanUsername, hash, cleanName, cleanDesignation, hostel_block]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'A staff account with that Login ID already exists.' });
    }
    res.status(500).json({ error: err.message });
  }
});

// Admin: Delete Staff account
app.delete('/api/staff/:id', requireAuth, requireRole('ADMIN'), async (req, res) => {
  try {
    const db = getPool();
    await db.query("DELETE FROM users WHERE id = $1 AND role = 'STAFF'", [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Complaints: Role-filtered list
app.get('/api/complaints', requireAuth, async (req, res) => {
  try {
    const db = getPool();
    let result;

    if (req.user.role === 'STUDENT') {
      result = await db.query(
        'SELECT * FROM complaints WHERE student_id = $1 OR (student_usn IS NOT NULL AND student_usn = $2) ORDER BY id DESC',
        [req.user.id, req.user.usn || '']
      );
    } else if (req.user.role === 'STAFF') {
      if (req.query.scope === 'all') {
        result = await db.query('SELECT * FROM complaints ORDER BY id DESC');
      } else {
        result = await db.query(
          'SELECT * FROM complaints WHERE assigned_staff_id = $1 ORDER BY id DESC',
          [req.user.id]
        );
      }
    } else {
      result = await db.query('SELECT * FROM complaints ORDER BY id DESC');
    }

    res.json(result.rows.map(formatComplaint));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Complaints: Create (Student or Admin)
app.post('/api/complaints', requireAuth, async (req, res) => {
  try {
    const {
      title,
      category = 'OTHER',
      description,
      block_name = req.user.hostel_block || 'Block A',
      room = req.user.room_number || 'General',
      priority = 'NORMAL',
      emergency = false,
      photo_url = ''
    } = req.body || {};

    if (!title || !description) {
      return res.status(400).json({ error: 'Title and description are required.' });
    }

    const db = getPool();
    const cleanCategory = String(category).toUpperCase();
    const isEmergency = Boolean(emergency);
    const cleanPriority = isEmergency
      ? 'EMERGENCY'
      : ['NORMAL', 'HIGH', 'EMERGENCY'].includes(String(priority).toUpperCase())
        ? String(priority).toUpperCase()
        : 'NORMAL';
    const location = `${block_name}, ${room}`;
    const assignedTeam = isEmergency ? 'Urgent — Pending Admin Assignment' : 'Pending Admin Assignment';
    const initialUpdates = isEmergency
      ? ['Emergency report submitted — awaiting urgent Admin assignment']
      : ['Complaint submitted — awaiting Admin assignment'];

    const tempTicket = `HF-TMP-${Date.now()}`;
    const inserted = await db.query(
      `INSERT INTO complaints
       (ticket_id, student_id, student_name, student_usn, title, category, description, location, block_name, room, priority, status, emergency, assigned_team, updates_json, photo_url)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, 'SUBMITTED', $12, $13, $14, $15)
       RETURNING id`,
      [
        tempTicket,
        req.user.id,
        req.user.full_name,
        req.user.usn || null,
        title.trim(),
        cleanCategory,
        description.trim(),
        location,
        block_name,
        room,
        cleanPriority,
        isEmergency,
        assignedTeam,
        JSON.stringify(initialUpdates),
        photo_url || null
      ]
    );

    const newId = inserted.rows[0].id;
    const ticketId = `HF-${1048 + newId}`;
    const updated = await db.query(
      'UPDATE complaints SET ticket_id = $1 WHERE id = $2 RETURNING *',
      [ticketId, newId]
    );

    res.status(201).json(formatComplaint(updated.rows[0]));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Complaints: Admin assigns complaint to a Staff member
app.patch('/api/complaints/:id/assign', requireAuth, requireRole('ADMIN'), async (req, res) => {
  try {
    const { id } = req.params;
    const { staff_id } = req.body || {};
    if (!staff_id) {
      return res.status(400).json({ error: 'Please select a staff member to assign.' });
    }

    const db = getPool();
    const staffRes = await db.query(
      "SELECT id, username, full_name, designation FROM users WHERE id = $1 AND role = 'STAFF' LIMIT 1",
      [staff_id]
    );
    if (!staffRes.rows.length) {
      return res.status(404).json({ error: 'Selected staff member not found.' });
    }
    const staff = staffRes.rows[0];

    const existing = await db.query('SELECT * FROM complaints WHERE id = $1 LIMIT 1', [id]);
    if (!existing.rows.length) {
      return res.status(404).json({ error: 'Complaint not found.' });
    }

    const updates = parseUpdates(existing.rows[0].updates_json);
    const assignNote = `Assigned to ${staff.full_name} (${staff.designation || staff.username}) by Admin`;
    if (updates[updates.length - 1] !== assignNote) {
      updates.push(assignNote);
    }

    const nextStatus = existing.rows[0].status === 'SUBMITTED' ? 'ASSIGNED' : existing.rows[0].status;
    const updated = await db.query(
      `UPDATE complaints
       SET assigned_staff_id = $1, assigned_staff_name = $2, assigned_team = $3, status = $4, updates_json = $5, updated_at = CURRENT_TIMESTAMP
       WHERE id = $6
       RETURNING *`,
      [staff.id, staff.full_name, staff.designation || staff.username, nextStatus, JSON.stringify(updates), id]
    );

    res.json(formatComplaint(updated.rows[0]));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Complaints: Update status (Staff or Admin)
app.patch('/api/complaints/:id/status', requireAuth, requireRole('STAFF', 'ADMIN'), async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body || {};
    const allowed = ['SUBMITTED', 'ASSIGNED', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ error: `Status must be one of: ${allowed.join(', ')}` });
    }

    const db = getPool();
    const existing = await db.query('SELECT * FROM complaints WHERE id = $1', [id]);
    if (!existing.rows.length) {
      return res.status(404).json({ error: 'Complaint not found.' });
    }

    if (req.user.role === 'STAFF' && existing.rows[0].assigned_staff_id !== req.user.id) {
      return res.status(403).json({ error: 'You can only update complaints assigned to you.' });
    }

    const updates = parseUpdates(existing.rows[0].updates_json);
    const labelMap = {
      SUBMITTED: 'Marked as Submitted',
      ASSIGNED: 'Assigned to maintenance team',
      IN_PROGRESS: `Work in progress (${req.user.full_name})`,
      RESOLVED: `Resolved by ${req.user.full_name}`,
      CLOSED: 'Ticket closed'
    };
    const nextNote = labelMap[status];
    if (updates[updates.length - 1] !== nextNote) {
      updates.push(nextNote);
    }

    const updated = await db.query(
      'UPDATE complaints SET status = $1, updates_json = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $3 RETURNING *',
      [status, JSON.stringify(updates), id]
    );

    res.json(formatComplaint(updated.rows[0]));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Complaints: Check duplicate open complaints
app.post('/api/complaints/check-duplicate', requireAuth, async (req, res) => {
  try {
    const { block_name = '', category = '', title = '' } = req.body || {};
    const db = getPool();
    const result = await db.query(
      `SELECT ticket_id, title, block_name, status FROM complaints
       WHERE status NOT IN ('RESOLVED', 'CLOSED')
         AND (block_name = $1 OR category = $2)
       ORDER BY id DESC LIMIT 3`,
      [block_name, String(category).toUpperCase()]
    );
    const keywords = String(title).toLowerCase().split(/\s+/).filter(w => w.length > 3);
    const matches = result.rows.filter(r => {
      if (!keywords.length) return true;
      const hay = r.title.toLowerCase();
      return keywords.some(k => hay.includes(k)) || r.block_name === block_name;
    });
    res.json({ matches });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Announcements
app.get('/api/announcements', requireAuth, async (_req, res) => {
  try {
    const db = getPool();
    const result = await db.query('SELECT * FROM announcements ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Hostel Buzz
app.get('/api/buzz', requireAuth, async (_req, res) => {
  try {
    const db = getPool();
    const result = await db.query('SELECT * FROM buzz_posts ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/buzz', requireAuth, async (req, res) => {
  try {
    const { tag = req.user.hostel_block || 'HOSTEL', text, emoji = '✨' } = req.body || {};
    if (!text || !text.trim()) {
      return res.status(400).json({ error: 'Post text is required.' });
    }
    const db = getPool();
    const result = await db.query(
      'INSERT INTO buzz_posts (author, tag, text, emoji, likes) VALUES ($1, $2, $3, $4, 0) RETURNING *',
      [req.user.full_name || 'Student', String(tag).toUpperCase(), text.trim().slice(0, 180), emoji]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/buzz/:id/like', requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const delta = req.body?.unlike ? -1 : 1;
    const db = getPool();
    const result = await db.query(
      'UPDATE buzz_posts SET likes = GREATEST(0, likes + $1) WHERE id = $2 RETURNING *',
      [delta, id]
    );
    if (!result.rows.length) return res.status(404).json({ error: 'Post not found.' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Gemini API Chatbot ("Flow Assistant") with model fallback
app.post('/api/chat', async (req, res) => {
  const { message } = req.body || {};
  if (!message || !String(message).trim()) {
    return res.status(400).json({ error: 'Message is required.' });
  }

  const userMsg = String(message).trim();
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  const preferredModel = (process.env.GEMINI_MODEL || 'gemini-flash-latest').trim();

  if (!apiKey) {
    const q = userMsg.toLowerCase();
    let fallback = 'Raise a complaint from "Raise a complaint" in the sidebar, then track its live status in "My complaints".';
    if (q.includes('emergency') || q.includes('spark') || q.includes('fire') || q.includes('danger')) {
      fallback = 'Use "Emergency help" for urgent facility issues. For immediate danger, contact hostel security / warden or emergency services directly.';
    } else if (q.includes('qr')) {
      fallback = 'Open "Scan location QR", pick a hostel location, and click "Use this location" to pre-fill your complaint form.';
    } else if (q.includes('track') || q.includes('status') || q.includes('ticket')) {
      fallback = 'Open "My complaints" and click any ticket to view its status, assigned staff/team, and progress timeline.';
    }
    return res.json({
      reply: `${fallback}\n\n(Note: Add GEMINI_API_KEY in .env to enable live Gemini AI responses.)`,
      source: 'fallback'
    });
  }

  const systemInstruction = `You are "Flow Assistant", the friendly, concise AI helper for Hostel Flow (After Hours Edition) — a student hostel maintenance & community web app for BMSCE Hostel.
Answer website-related and hostel-portal questions clearly in 1-3 short sentences with a warm, helpful tone.
How Hostel Flow works:
1. Authentication: Students register with their unique USN (one account per USN) and log in with USN + password. Admin ("Mohan") logs in to manage complaints and create Staff accounts. Staff log in with the designation/ID and password assigned by Admin.
2. Complaint Workflow: Students raise a complaint -> Admin sees it in the Admin Control Room and assigns it to a Staff member -> Staff sees assigned complaints in Maintenance HQ and updates status (Assigned -> In Progress -> Resolved -> Closed) -> Student tracks live progress in "My complaints".
3. Other features: "Scan location QR" pre-fills block & room; "Emergency help" flags urgent issues; "Announcements" shows hostel notices; "Hostel Buzz" is the student community feed & poll.`;

  const modelsToTry = Array.from(new Set([
    preferredModel,
    'gemini-flash-latest',
    'gemini-3.1-flash-lite',
    'gemini-2.5-flash-lite',
    'gemini-flash-lite-latest',
    'gemini-3-flash-preview'
  ]));

  let lastError = '';
  for (const model of modelsToTry) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: 'user', parts: [{ text: userMsg }] }],
          generationConfig: {
            temperature: 0.5,
            maxOutputTokens: 250
          }
        })
      });

      const data = await response.json();
      if (response.ok) {
        const reply = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim()
          || 'Sorry, I could not generate a response right now. Please try again!';
        return res.json({ reply, source: 'gemini', model });
      }

      lastError = data.error?.message || `HTTP ${response.status}`;
      if (![404, 429, 503].includes(response.status)) {
        break;
      }
    } catch (err) {
      lastError = err.message;
    }
  }

  console.error('Gemini chat error:', lastError);
  res.status(502).json({
    error: 'Gemini AI is currently busy or unavailable.',
    details: lastError
  });
});

// SPA fallback
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

async function start() {
  try {
    await initDatabase();
    console.log('✅ PostgreSQL database connected and initialized.');
  } catch (err) {
    console.error('⚠️ PostgreSQL initialization failed:', err.message);
  }

  app.listen(PORT, () => {
    console.log(`🚀 Hostel Flow running on http://localhost:${PORT}`);
  });
}

start();
