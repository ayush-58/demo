const { Pool } = require('pg');
const bcrypt = require('bcryptjs');

let pool = null;

function getPoolConfig() {
  const useSsl =
    process.env.DB_SSL === 'true' ||
    (process.env.DATABASE_URL && process.env.NODE_ENV === 'production');

  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ...(useSsl ? { ssl: { rejectUnauthorized: false } } : {})
    };
  }

  return {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 5432),
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'hostel_flow',
    ...(useSsl ? { ssl: { rejectUnauthorized: false } } : {})
  };
}

function getPool() {
  if (!pool) {
    pool = new Pool(getPoolConfig());
  }
  return pool;
}

async function initDatabase() {
  const db = getPool();

  await db.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      username VARCHAR(64) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      full_name VARCHAR(120) NOT NULL,
      role VARCHAR(10) NOT NULL DEFAULT 'STUDENT' CHECK (role IN ('STUDENT', 'STAFF', 'ADMIN')),
      usn VARCHAR(32) NULL UNIQUE,
      designation VARCHAR(80) NULL,
      hostel_block VARCHAR(50) DEFAULT 'Block A',
      room_number VARCHAR(20) DEFAULT '205',
      created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS complaints (
      id SERIAL PRIMARY KEY,
      ticket_id VARCHAR(20) NOT NULL UNIQUE,
      student_id INT NULL REFERENCES users(id) ON DELETE SET NULL,
      student_name VARCHAR(120) NOT NULL DEFAULT 'Student',
      student_usn VARCHAR(32) NULL,
      title VARCHAR(200) NOT NULL,
      category VARCHAR(30) NOT NULL,
      description TEXT NOT NULL,
      location VARCHAR(200) NOT NULL,
      block_name VARCHAR(50) NOT NULL DEFAULT 'Block A',
      room VARCHAR(80) NOT NULL DEFAULT 'General',
      priority VARCHAR(15) NOT NULL DEFAULT 'NORMAL' CHECK (priority IN ('NORMAL', 'HIGH', 'EMERGENCY')),
      status VARCHAR(20) NOT NULL DEFAULT 'SUBMITTED' CHECK (status IN ('SUBMITTED', 'ASSIGNED', 'IN_PROGRESS', 'RESOLVED', 'CLOSED')),
      emergency BOOLEAN NOT NULL DEFAULT FALSE,
      assigned_staff_id INT NULL REFERENCES users(id) ON DELETE SET NULL,
      assigned_staff_name VARCHAR(120) NULL,
      assigned_team VARCHAR(120) NOT NULL DEFAULT 'Pending Admin Assignment',
      updates_json TEXT NOT NULL,
      photo_url TEXT NULL,
      created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS announcements (
      id SERIAL PRIMARY KEY,
      tag VARCHAR(40) NOT NULL,
      title VARCHAR(200) NOT NULL,
      body TEXT NOT NULL,
      tone VARCHAR(20) NOT NULL DEFAULT 'orange',
      created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS buzz_posts (
      id SERIAL PRIMARY KEY,
      author VARCHAR(80) NOT NULL DEFAULT 'Anonymous',
      tag VARCHAR(40) NOT NULL DEFAULT 'HOSTEL',
      text VARCHAR(280) NOT NULL,
      emoji VARCHAR(16) NOT NULL DEFAULT '✨',
      likes INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Ensure the single Admin account (Mohan / mohan@123) exists
  const adminRes = await db.query(
    "SELECT id FROM users WHERE role = 'ADMIN' LIMIT 1"
  );
  if (adminRes.rows.length === 0) {
    const adminHash = await bcrypt.hash('mohan@123', 10);
    await db.query(
      `INSERT INTO users (username, password_hash, full_name, role, designation, hostel_block, room_number)
       VALUES ('Mohan', $1, 'Mohan (Hostel Admin)', 'ADMIN', 'Hostel Admin', 'Admin Office', 'HQ')`,
      [adminHash]
    );
  }

  // Seed a sample student and staff if no non-admin users exist yet
  const nonAdminRes = await db.query(
    "SELECT COUNT(*)::int AS count FROM users WHERE role != 'ADMIN'"
  );
  let sampleStudentId = null;
  let sampleStaffId = null;

  if (nonAdminRes.rows[0].count === 0) {
    const studentHash = await bcrypt.hash('student123', 10);
    const staffHash = await bcrypt.hash('staff123', 10);

    const stuRes = await db.query(
      `INSERT INTO users (username, password_hash, full_name, role, usn, hostel_block, room_number)
       VALUES ('1BM22CS001', $1, 'Adithya G.', 'STUDENT', '1BM22CS001', 'Block A', '205')
       RETURNING id`,
      [studentHash]
    );
    sampleStudentId = stuRes.rows[0].id;

    const stfRes = await db.query(
      `INSERT INTO users (username, password_hash, full_name, role, designation, hostel_block, room_number)
       VALUES ('IT-Support', $1, 'Kiran (IT Support)', 'STAFF', 'IT Support Team', 'Block B', 'HQ'),
              ('Plumber-01', $2, 'Ramesh (Plumbing)', 'STAFF', 'Plumbing Team', 'Block A', 'HQ'),
              ('Electrician-01', $3, 'Suresh (Electrical)', 'STAFF', 'Electrical Team', 'Block C', 'HQ')
       RETURNING id`,
      [staffHash, staffHash, staffHash]
    );
    sampleStaffId = stfRes.rows[0].id;
  } else {
    const stuRows = await db.query("SELECT id FROM users WHERE role = 'STUDENT' LIMIT 1");
    const stfRows = await db.query("SELECT id FROM users WHERE role = 'STAFF' LIMIT 1");
    sampleStudentId = stuRows.rows[0]?.id || null;
    sampleStaffId = stfRows.rows[0]?.id || null;
  }

  // Seed initial complaints if empty
  const compCountRes = await db.query('SELECT COUNT(*)::int AS count FROM complaints');
  if (compCountRes.rows[0].count === 0) {
    await db.query(
      `INSERT INTO complaints
       (ticket_id, student_id, student_name, student_usn, title, category, description, location, block_name, room, priority, status, emergency, assigned_staff_id, assigned_staff_name, assigned_team, updates_json)
       VALUES
       ('HF-1048', $1, 'Adithya G.', '1BM22CS001', 'Wi-Fi not working on 2nd floor', 'INTERNET', 'The Wi-Fi keeps disconnecting near the study area.', 'Block B, Study area', 'Block B', 'Study area', 'HIGH', 'IN_PROGRESS', FALSE, $2, 'Kiran (IT Support)', 'IT Support Team', $3),
       ('HF-1042', $1, 'Adithya G.', '1BM22CS001', 'Bathroom tap is leaking', 'PLUMBING', 'Tap keeps dripping even when fully closed.', 'Block A, 205', 'Block A', '205', 'NORMAL', 'RESOLVED', FALSE, NULL, 'Ramesh (Plumbing)', 'Plumbing Team', $4),
       ('HF-1036', $1, 'Adithya G.', '1BM22CS001', 'Corridor light not working', 'ELECTRICAL', 'The light outside the rooms is not turning on.', 'Block C, 3rd floor', 'Block C', '3rd floor', 'NORMAL', 'SUBMITTED', FALSE, NULL, NULL, 'Pending Admin Assignment', $5)`,
      [
        sampleStudentId,
        sampleStaffId,
        JSON.stringify(['Complaint submitted', 'Assigned to Kiran (IT Support) by Admin', 'Work in progress']),
        JSON.stringify(['Complaint submitted', 'Assigned to Ramesh (Plumbing) by Admin', 'Work in progress', 'Resolved']),
        JSON.stringify(['Complaint submitted — awaiting Admin assignment'])
      ]
    );
  }

  // Seed announcements if empty
  const annCountRes = await db.query('SELECT COUNT(*)::int AS count FROM announcements');
  if (annCountRes.rows[0].count === 0) {
    await db.query(
      `INSERT INTO announcements (tag, title, body, tone) VALUES
       ('IMPORTANT', 'Water supply maintenance — Block A', 'Water supply may be interrupted between 2 PM and 4 PM today.', 'orange'),
       ('HOSTEL UPDATE', 'Wi-Fi maintenance completed', 'The network in Block C has been restored. Please reconnect your devices.', 'purple'),
       ('EVENT', 'Common room gaming evening 🎮', 'Join us this Friday from 7 PM. Bring your own controller!', 'green')`
    );
  }

  // Seed buzz posts if empty
  const buzzCountRes = await db.query('SELECT COUNT(*)::int AS count FROM buzz_posts');
  if (buzzCountRes.rows[0].count === 0) {
    await db.query(
      `INSERT INTO buzz_posts (author, tag, text, emoji, likes) VALUES
       ('Room 204 legend', 'BLOCK A', 'Whoever finished the midnight Maggi and left the vessel in the sink… we need to talk. 😭', '🍜', 18),
       ('Anonymous', 'BLOCK B', 'Wi-Fi is working near the stairs. This is not a drill. Repeat: NOT A DRILL. 📶', '📶', 32)`
    );
  }
}

module.exports = { getPool, initDatabase };
