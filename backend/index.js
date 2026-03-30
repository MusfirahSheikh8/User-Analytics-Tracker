import express from "express";
import cors from "cors";
import pool from "./db.js";
import { v4 as uuidv4 } from "uuid";
import analyticsRouter from "./routes/analytics.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  req.sessionId = req.headers["x-session-id"] || uuidv4();
  next();
});

app.use("/analytics", analyticsRouter);

app.get("/health", (req, res) => res.json({ ok: true }));

app.get("/stats", async (req, res) => {
  try {
    const clicks = await pool.query(`
      SELECT event_name AS event, COUNT(*)::int as count
      FROM analytics
      WHERE event_type = 'click'
      GROUP BY event_name
      ORDER BY count DESC
      LIMIT 5
    `);

    const usersToday = await pool.query(`
      SELECT COUNT(DISTINCT COALESCE(user_id, session_id))::int as count
      FROM analytics
      WHERE created_at >= date_trunc('day', now() AT TIME ZONE 'utc')
    `);

    const { rows: avgRows } = await pool.query(`
      SELECT AVG(EXTRACT(EPOCH FROM (end_ts - start_ts))) AS avg_seconds
      FROM (
        SELECT session_id,
               MIN(created_at) FILTER (WHERE event_type = 'session_start') AS start_ts,
               MAX(created_at) FILTER (WHERE event_type = 'session_end') AS end_ts
        FROM analytics
        GROUP BY session_id
      ) t
      WHERE start_ts IS NOT NULL AND end_ts IS NOT NULL;
    `);
    const avgSeconds = avgRows[0].avg_seconds ? Number(avgRows[0].avg_seconds) : 0;

    res.json({
      topEvents: clicks.rows,
      uniqueUsersToday: usersToday.rows[0].count || 0,
      avgSessionSeconds: avgSeconds
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
