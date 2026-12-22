import { Router } from 'express'
import { pool } from '../db.js'

const router = Router()

const BANNER_COLUMNS = 'sr_no, banner_name, file_name, publisher_name, display_order'
const MAX_BANNERS = 5

// GET /api/banners — up to 5 active banners for the homepage carousel.
// If none are active, falls back to the single most recently added
// banner (regardless of is_active) so the site never renders empty.
router.get('/', async (req, res) => {
  try {
    const [activeRows] = await pool.query(
      `SELECT ${BANNER_COLUMNS}
       FROM banners
       WHERE is_active = 1
       ORDER BY display_order ASC, sr_no ASC
       LIMIT ${MAX_BANNERS}`,
    )

    if (activeRows.length > 0) {
      return res.json(activeRows)
    }

    const [fallbackRows] = await pool.query(
      `SELECT ${BANNER_COLUMNS}
       FROM banners
       ORDER BY created_at DESC
       LIMIT 1`,
    )
    res.json(fallbackRows)
  } catch (err) {
    console.error('Failed to fetch banners', err)
    res.status(500).json({ error: 'Failed to fetch banners' })
  }
})

export default router
