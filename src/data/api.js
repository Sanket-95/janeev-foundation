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
import { mediaCoverage } from './mediaCoverage'
import { awards } from './awards'
import { banners } from './banners'

export const getOrgInfo = () => orgInfo
export const getStats = () => stats
export const getAbout = () => about
export const getNavigation = () => navigation

export const getBanners = () => banners

export const getWorkAreas = () => workAreas
export const getWorkArea = (slug) => getWorkAreaBySlug(slug)

export const getGalleryItems = () => galleryItems
export const getGalleryCategories = () => galleryCategories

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
