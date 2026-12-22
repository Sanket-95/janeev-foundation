import multer from 'multer'
import path from 'node:path'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
export const BANNERS_DIR = path.join(__dirname, '..', 'uploads', 'banners')

fs.mkdirSync(BANNERS_DIR, { recursive: true })

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, BANNERS_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase()
    cb(null, `banner-${Date.now()}${ext}`)
  },
})

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

export const uploadBannerImage = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_TYPES.includes(file.mimetype)) {
      return cb(new Error('Only JPG, PNG or WEBP images are allowed'))
    }
    cb(null, true)
  },
})
