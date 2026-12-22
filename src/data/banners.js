import janeevBanner from '../assets/banners/janeevbanner.png'
import janeevBanner3 from '../assets/banners/janeevbanner3.png'

// Local fallback used by getBanners() (src/data/api.js) when the DB-backed
// API is unreachable or empty. Each entry can be any image format — Vite
// resolves imports by exact filename, so extensions never need
// special-casing here or in Banner.jsx.
export const banners = [
  {
    image: janeevBanner,
    alt: 'जाणीव फाउंडेशन, रत्नागिरी — समाजासाठी आज, सुंदर उद्यासाठी साथ',
  },
  {
    image: janeevBanner3,
    alt: 'जाणीव फाउंडेशन, रत्नागिरी — विद्यार्थ्यांचे वृक्षारोपण',
  },
]
