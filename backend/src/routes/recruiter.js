const express = require('express');
const pool = require('../db/pool');
const { authRequired, roleRequired } = require('../middleware/auth');

const router = express.Router();

router.use(authRequired);

router.get('/couriers', roleRequired('recruiter', 'moderator', 'admin'), async (req, res) => {
  const isRecruiter = req.user.role === 'recruiter';
  const query = isRecruiter
    ? 'SELECT * FROM couriers WHERE recruiter_id = $1 ORDER BY created_at DESC'
    : 'SELECT * FROM couriers ORDER BY created_at DESC';
  const params = isRecruiter ? [req.user.id] : [];

  const rows = await pool.query(query, params);
  return res.json(rows.rows);
});

router.get('/city-rates', async (_, res) => {
  const rows = await pool.query('SELECT * FROM city_rates ORDER BY city ASC');
  return res.json(rows.rows);
});

router.post('/payout-requests', roleRequired('recruiter'), async (req, res) => {
  const { amount, method, comment } = req.body;
  const row = await pool.query(
    'INSERT INTO payout_requests (user_id, amount, method, comment, status) VALUES ($1, $2, $3, $4, $5) RETURNING *',
    [req.user.id, amount, method, comment || null, 'pending']
  );
  return res.status(201).json(row.rows[0]);
});

module.exports = router;
