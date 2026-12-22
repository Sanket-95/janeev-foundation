import express from 'express'
import cors from 'cors'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import bannersRouter from './routes/banners.js'
import authRouter from './routes/auth.js'
import adminBannersRouter from './routes/adminBanners.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const app = express()
app.use(cors())
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

app.use('/api/banners', bannersRouter)
app.use('/api/auth', authRouter)
app.use('/api/admin/banners', adminBannersRouter)

app.get('/api/health', (req, res) => res.json({ ok: true }))

const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
  // Binds to all interfaces by default (Node's standard listen(port) behavior),
  // so this is also reachable at http://<this-machine's-LAN-IP>:PORT
  console.log(`Janeev API listening on http://localhost:${PORT}`)
})
