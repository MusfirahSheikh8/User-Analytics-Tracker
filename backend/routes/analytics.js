import express from 'express';
import pool from '../db.js';
const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { user_id, session_id, event_type, event_name, url, metadata } = req.body;
    const sid = session_id || req.headers['x-session-id'] || req.sessionId;
    if (!sid || !event_type) {
      return res.status(400).json({ error: 'session_id and event_type are required' });
    }
    const meta = metadata ? JSON.stringify(metadata) : null;
    const q = `INSERT INTO analytics (user_id, session_id, event_type, event_name, url, metadata)
               VALUES ($1,$2,$3,$4,$5,$6) RETURNING *;`;
    const values = [user_id || null, sid, event_type, event_name || null, url || null, meta];
    const { rows } = await pool.query(q, values);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/most-clicked-buttons', async (req, res) => {
  try {
    const q = `
      SELECT COALESCE(event_name, '') AS event_name, COUNT(*)::int AS clicks
      FROM analytics
      WHERE event_type = 'click'
      GROUP BY event_name
      ORDER BY clicks DESC
      LIMIT 10;
    `;
    const { rows } = await pool.query(q);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/avg-session-time', async (req, res) => {
  try {
    const q = `
      SELECT AVG(EXTRACT(EPOCH FROM (end_ts - start_ts))) AS avg_seconds
      FROM (
        SELECT session_id,
               MIN(created_at) FILTER (WHERE event_type = 'session_start') AS start_ts,
               MAX(created_at) FILTER (WHERE event_type = 'session_end') AS end_ts
        FROM analytics
        GROUP BY session_id
      ) t
      WHERE start_ts IS NOT NULL AND end_ts IS NOT NULL;
    `;
    const { rows } = await pool.query(q);
    const avg = rows[0].avg_seconds ? Number(rows[0].avg_seconds) : 0;
    res.json({ avg_seconds: avg });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/total-users-today', async (req, res) => {
  try {
    const q = `
      SELECT COUNT(DISTINCT COALESCE(user_id, session_id))::int AS total_users
      FROM analytics
      WHERE created_at >= date_trunc('day', now() AT TIME ZONE 'utc');
    `;
    const { rows } = await pool.query(q);
    res.json({ total_users: parseInt(rows[0].total_users || 0, 10) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/events-over-time', async (req, res) => {
  try {
    const days = parseInt(req.query.days || '7', 10);
    const q = `
      SELECT to_char(created_at::date, 'YYYY-MM-DD') AS day, COUNT(*)::int AS count
      FROM analytics
      WHERE created_at >= (current_date - ($1::int - 1))
      GROUP BY day
      ORDER BY day;
    `;
    const { rows } = await pool.query(q, [days]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
