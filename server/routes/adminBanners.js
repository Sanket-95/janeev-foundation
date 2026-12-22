import { Router } from 'express'
import fs from 'node:fs/promises'
import path from 'node:path'
import { pool } from '../db.js'
import { requireAuth } from '../middleware/requireAuth.js'
import { uploadBannerImage, BANNERS_DIR } from '../middleware/upload.js'

const router = Router()
const MAX_ACTIVE_BANNERS = 5

router.use(requireAuth)

// GET /api/admin/banners — every banner (any status), active ones first,
// for the "Manage Banners" list.
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT sr_no, banner_name, file_name, publisher_name, display_order, is_active, created_at
       FROM banners
       ORDER BY is_active DESC, display_order ASC, sr_no ASC`,
    )
    res.json(rows)
  } catch (err) {
    console.error('Failed to list banners', err)
    res.status(500).json({ error: 'Failed to list banners' })
  }
})

// PATCH /api/admin/banners/:srNo/toggle — flips is_active. Enforces the
// 5-active-banner cap when turning one on.
router.patch('/:srNo/toggle', async (req, res) => {
  const srNo = Number(req.params.srNo)

  try {
    const [[banner]] = await pool.query('SELECT is_active FROM banners WHERE sr_no = ?', [srNo])
    if (!banner) return res.status(404).json({ error: 'Banner not found' })

    const turningOn = banner.is_active === 0
    if (turningOn) {
      const [[{ activeCount }]] = await pool.query(
        'SELECT COUNT(*) AS activeCount FROM banners WHERE is_active = 1',
      )
      if (activeCount >= MAX_ACTIVE_BANNERS) {
        return res.status(400).json({ error: `जास्तीत जास्त ${MAX_ACTIVE_BANNERS} बॅनर सक्रिय करता येतील.` })
      }
    }

    await pool.query('UPDATE banners SET is_active = ? WHERE sr_no = ?', [turningOn ? 1 : 0, srNo])
    res.json({ ok: true, is_active: turningOn ? 1 : 0 })
  } catch (err) {
    console.error('Failed to toggle banner', err)
    res.status(500).json({ error: 'Failed to toggle banner' })
  }
})

// POST /api/admin/banners — upload a new banner (multipart: image + fields).
// New banners start disabled; the admin enables them explicitly via the
// toggle above (which enforces the 5-active cap).
router.post('/', uploadBannerImage.single('image'), async (req, res) => {
  const { banner_name: bannerName, publisher_name: publisherName } = req.body || {}

  if (!req.file) {
    return res.status(400).json({ error: 'बॅनर इमेज आवश्यक आहे.' })
  }
  if (!bannerName || !publisherName) {
    return res.status(400).json({ error: 'बॅनर नाव आणि प्रकाशकाचे नाव आवश्यक आहे.' })
  }

  try {
    const [[{ maxOrder }]] = await pool.query(
      'SELECT COALESCE(MAX(display_order), 0) AS maxOrder FROM banners',
    )
    const [result] = await pool.query(
      `INSERT INTO banners (banner_name, file_name, publisher_name, display_order, is_active)
       VALUES (?, ?, ?, ?, 0)`,
      [bannerName, req.file.filename, publisherName, maxOrder + 1],
    )
    res.status(201).json({ ok: true, sr_no: result.insertId, file_name: req.file.filename })
  } catch (err) {
    console.error('Failed to save uploaded banner', err)
    res.status(500).json({ error: 'बॅनर अपलोड करताना त्रुटी आली.' })
  }
})

// DELETE /api/admin/banners/:srNo — removes the DB row and its image
// file. Missing file on disk is not treated as an error (already gone
// is the desired end state either way).
router.delete('/:srNo', async (req, res) => {
  const srNo = Number(req.params.srNo)

  try {
    const [[banner]] = await pool.query('SELECT file_name FROM banners WHERE sr_no = ?', [srNo])
    if (!banner) return res.status(404).json({ error: 'Banner not found' })

    await pool.query('DELETE FROM banners WHERE sr_no = ?', [srNo])

    try {
      await fs.unlink(path.join(BANNERS_DIR, banner.file_name))
    } catch (fileErr) {
      if (fileErr.code !== 'ENOENT') throw fileErr
    }

    res.json({ ok: true })
  } catch (err) {
    console.error('Failed to delete banner', err)
    res.status(500).json({ error: 'बॅनर हटवता आले नाही.' })
  }
})

export default router
