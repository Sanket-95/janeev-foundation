import { Navigate } from 'react-router-dom'
import { isAdminLoggedIn } from '../utils/adminSession'

// Wraps admin-only routes. No token in localStorage -> straight to /login.
// (The token itself is still verified server-side on every API call via
// requireAuth in server/middleware — this is just the frontend gate.)
export default function RequireAdminAuth({ children }) {
  if (!isAdminLoggedIn()) {
    return <Navigate to="/login" replace />
  }
  return children
}
