import { Router } from 'express'
import jwt from 'jsonwebtoken'
import { pool } from '../db.js'
import { JWT_SECRET, requireAuth } from '../middleware/requireAuth.js'

const router = Router()

// POST /api/auth/login — { username, password } -> { token, username, role }
// Plain-text password comparison against logincrd.password, per request
// (no hashing). Only accounts with is_enable = 1 can log in.
router.post('/login', async (req, res) => {
  const { username, password } = req.body || {}
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' })
  }

  try {
    const [rows] = await pool.query(
      'SELECT id, user, password, roll FROM logincrd WHERE user = ? AND is_enable = 1 LIMIT 1',
      [username],
    )
    const account = rows[0]
    if (!account || account.password !== password) {
      return res.status(401).json({ error: 'Invalid username or password' })
    }

    const token = jwt.sign(
      { id: account.id, username: account.user, role: account.roll },
      JWT_SECRET,
      { expiresIn: '8h' },
    )
    res.json({ token, username: account.user, role: account.roll })
  } catch (err) {
    console.error('Login failed', err)
    res.status(500).json({ error: 'Login failed, please try again' })
  }
})

// GET /api/auth/me — validates a token, used by the frontend route guard
// to confirm a stored session is still valid.
router.get('/me', requireAuth, (req, res) => {
  res.json({ username: req.admin.username, role: req.admin.role })
})

export default router
