const express = require('express');
const pool = require('../db/pool');
const { authRequired, roleRequired } = require('../middleware/auth');

const router = express.Router();

router.use(authRequired, roleRequired('admin', 'moderator'));

router.get('/payout-requests', async (_, res) => {
  const rows = await pool.query(
    `SELECT pr.id, pr.created_at, pr.amount, pr.status, u.name AS recruiter
     FROM payout_requests pr JOIN users u ON u.id = pr.user_id ORDER BY pr.created_at DESC`
  );
  return res.json(rows.rows);
});

router.patch('/payout-requests/:id', async (req, res) => {
  const { status } = req.body;
  const rows = await pool.query('UPDATE payout_requests SET status = $1 WHERE id = $2 RETURNING *', [status, req.params.id]);
  return res.json(rows.rows[0]);
});

router.get('/recruiters', async (_, res) => {
  const rows = await pool.query(
    `SELECT u.id, u.name, u.phone, u.email, u.created_at, COUNT(c.id) AS invited_couriers
     FROM users u LEFT JOIN couriers c ON c.recruiter_id = u.id
     WHERE u.role = 'recruiter' GROUP BY u.id ORDER BY u.created_at DESC`
  );
  return res.json(rows.rows);
});

router.get('/staff', async (req, res) => {
  const rows = await pool.query("SELECT id, name, email, role FROM users WHERE role IN ('admin', 'moderator') ORDER BY id ASC");
  return res.json(rows.rows);
});

router.post('/staff', roleRequired('admin'), async (req, res) => {
  const { name, email, passwordHash, role } = req.body;
  if (!['admin', 'moderator'].includes(role)) return res.status(400).json({ message: 'Invalid role' });
  const rows = await pool.query(
    'INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role',
    [name, email, passwordHash, role]
  );
  return res.status(201).json(rows.rows[0]);
});

module.exports = router;
