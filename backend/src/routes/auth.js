const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../db/pool');

const router = express.Router();

router.post('/register', async (req, res) => {
  const { name, phone, email, password } = req.body;
  if (!name || !password || (!phone && !email)) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await pool.query(
    `INSERT INTO users (name, phone, email, password_hash, role)
     VALUES ($1, $2, $3, $4, 'recruiter') RETURNING id, name, phone, email, role, created_at`,
    [name, phone || null, email || null, passwordHash]
  );

  return res.status(201).json(user.rows[0]);
});

router.post('/login', async (req, res) => {
  const { login, password } = req.body;
  const user = await pool.query('SELECT * FROM users WHERE phone = $1 OR email = $1', [login]);
  if (!user.rows[0]) return res.status(401).json({ message: 'Invalid credentials' });

  const valid = await bcrypt.compare(password, user.rows[0].password_hash);
  if (!valid) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign(
    { id: user.rows[0].id, role: user.rows[0].role, name: user.rows[0].name },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  return res.json({ token, user: { id: user.rows[0].id, name: user.rows[0].name, role: user.rows[0].role } });
});

module.exports = router;
