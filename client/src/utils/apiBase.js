// Derives the backend's base URL from whatever host the browser actually
// used to load the page, instead of a hardcoded "localhost" — so the
// same build works whether opened as http://localhost:5173,
// http://192.168.x.x:5173 from another device on the LAN, or a real
// domain later. Only the API port needs configuring (VITE_API_PORT).
const API_PORT = import.meta.env.VITE_API_PORT || 4000

export const getApiBase = () => {
  if (typeof window === 'undefined') return ''
  return `${window.location.protocol}//${window.location.hostname}:${API_PORT}`
}
