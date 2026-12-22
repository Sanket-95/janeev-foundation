// Single data-access boundary for the whole app.
//
// Today every function just returns a local JS module synchronously.
// When the Node/Express backend is introduced, only this file needs to
// change — swap each function body for a `fetch('/api/...')` call and
// keep the same return shape. Components and pages should always import
// from here, never straight from the sibling data modules, so that swap
// stays a one-file change.

import { orgInfo, stats, about, navigation } from './siteContent'
import { workAreas, getWorkAreaBySlug } from './workAreas'
import { galleryItems, galleryCategories } from './gallery'
import { galleryVideos } from './galleryVideos'
import { mediaCoverage } from './mediaCoverage'
import { awards } from './awards'
import { banners } from './banners'
import { getAdminToken } from '../utils/adminSession'
import { getApiBase } from '../utils/apiBase'

export const getOrgInfo = () => orgInfo
export const getStats = () => stats
export const getAbout = () => about
export const getNavigation = () => navigation

// First real example of the swap described up top: this now hits the
// Node/MySQL backend (server/) for banner metadata, and falls back to the
// local `banners` list if the API is unreachable or empty — the static
// site keeps working with zero backend running.
export const getBanners = async () => {
  const apiBase = getApiBase()
  try {
    const res = await fetch(`${apiBase}/api/banners`)
    if (res.ok) {
      const rows = await res.json()
      if (Array.isArray(rows) && rows.length > 0) {
        return rows.map((row) => ({
          image: `${apiBase}/uploads/banners/${row.file_name}`,
          alt: row.banner_name,
        }))
      }
    }
  } catch (err) {
    console.warn('Banner API unavailable, using local banners instead.', err)
  }
  return banners
}

export const getWorkAreas = () => workAreas
export const getWorkArea = (slug) => getWorkAreaBySlug(slug)

export const getGalleryItems = () => galleryItems
export const getGalleryCategories = () => galleryCategories
export const getGalleryVideos = () => galleryVideos

export const getMediaCoverage = () => mediaCoverage

export const getAwards = () => awards

// Form submission stubs. In the static build these just resolve locally;
// once the Node API exists, point these at `POST /api/volunteers`,
// `POST /api/contact`, etc., keeping the call signature identical so the
// form components don't need to change.
export const submitVolunteerForm = async (data) => {
  console.info('[stub] volunteer form submitted', data)
  return { ok: true }
}

export const submitContactForm = async (data) => {
  console.info('[stub] contact form submitted', data)
  return { ok: true }
}

// Gallery admin upload — frontend only for now (no /api/admin/gallery
// yet). `formData` carries media_type, title, category, and either an
// `image` file/blob or a `youtube_id`, matching the shape the eventual
// backend route will expect (same pattern as banner uploads).
export const uploadGalleryItem = async (formData) => {
  console.info('[stub] gallery item submitted', Object.fromEntries(formData.entries()))
  return { ok: true }
}

// Awards admin upload — frontend only for now (no /api/admin/awards
// yet). `formData` carries title, summary, and an `image` file/blob —
// no category, per request.
export const uploadAward = async (formData) => {
  console.info('[stub] award submitted', Object.fromEntries(formData.entries()))
  return { ok: true }
}

// Real (non-stub) call — the admin login has nothing to authenticate
// against without an actual API, so this always hits the backend.
export const loginAdmin = async ({ username, password }) => {
  const apiBase = getApiBase()
  try {
    const res = await fetch(`${apiBase}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
    const data = await res.json()
    if (!res.ok) {
      return { ok: false, error: data.error || 'लॉगिन अयशस्वी झाले.' }
    }
    return { ok: true, token: data.token, username: data.username, role: data.role }
  } catch (err) {
    console.error('Login request failed', err)
    return { ok: false, error: 'सर्व्हरशी संपर्क होऊ शकला नाही.' }
  }
}

// --- Admin banner management (all require a logged-in session) ---

const authHeaders = () => ({ Authorization: `Bearer ${getAdminToken()}` })

// Every banner regardless of status, for the "Manage Banners" list —
// backend already orders active-first.
export const getAllBanners = async () => {
  const apiBase = getApiBase()
  const res = await fetch(`${apiBase}/api/admin/banners`, { headers: authHeaders() })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'बॅनर यादी मिळाली नाही.')
  return data.map((row) => ({
    ...row,
    image: `${apiBase}/uploads/banners/${row.file_name}`,
  }))
}

// Flips is_active. Server enforces the 5-active cap and returns a Marathi
// error message if it's already full — surfaced to the caller as-is.
export const toggleBanner = async (srNo) => {
  const apiBase = getApiBase()
  const res = await fetch(`${apiBase}/api/admin/banners/${srNo}/toggle`, {
    method: 'PATCH',
    headers: authHeaders(),
  })
  const data = await res.json()
  if (!res.ok) return { ok: false, error: data.error || 'बदल जतन करता आला नाही.' }
  return { ok: true, isActive: data.is_active }
}

// `formData` must contain: image (File, pre-cropped), banner_name,
// publisher_name. New banners start disabled.
export const uploadBanner = async (formData) => {
  const apiBase = getApiBase()
  try {
    const res = await fetch(`${apiBase}/api/admin/banners`, {
      method: 'POST',
      headers: authHeaders(),
      body: formData,
    })
    const data = await res.json()
    if (!res.ok) return { ok: false, error: data.error || 'बॅनर अपलोड करता आला नाही.' }
    return { ok: true, ...data }
  } catch (err) {
    console.error('Banner upload failed', err)
    return { ok: false, error: 'सर्व्हरशी संपर्क होऊ शकला नाही.' }
  }
}

// Deletes both the DB row and its image file on the server.
export const deleteBanner = async (srNo) => {
  const apiBase = getApiBase()
  try {
    const res = await fetch(`${apiBase}/api/admin/banners/${srNo}`, {
      method: 'DELETE',
      headers: authHeaders(),
    })
    const data = await res.json()
    if (!res.ok) return { ok: false, error: data.error || 'बॅनर हटवता आला नाही.' }
    return { ok: true }
  } catch (err) {
    console.error('Banner delete failed', err)
    return { ok: false, error: 'सर्व्हरशी संपर्क होऊ शकला नाही.' }
  }
}
