import jwt from 'jsonwebtoken'

export const JWT_SECRET = process.env.JWT_SECRET || 'dev-only-insecure-secret-change-me'

if (!process.env.JWT_SECRET) {
  console.warn('[warn] JWT_SECRET not set in server/.env — using an insecure dev default. Set it before deploying.')
}

// Protects admin-only routes (banner upload, etc.). Expects
// `Authorization: Bearer <token>`, issued by POST /api/auth/login.
export function requireAuth(req, res, next) {
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : null
  if (!token) return res.status(401).json({ error: 'Not authenticated' })

  try {
    req.admin = jwt.verify(token, JWT_SECRET)
    next()
  } catch {
    res.status(401).json({ error: 'Invalid or expired session' })
  }
}
