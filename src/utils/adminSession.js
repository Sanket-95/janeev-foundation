const TOKEN_KEY = 'janeev_admin_token'
const USERNAME_KEY = 'janeev_admin_username'
const ROLE_KEY = 'janeev_admin_role'

export const saveAdminSession = (token, username, role) => {
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(USERNAME_KEY, username)
  localStorage.setItem(ROLE_KEY, role || '')
}

export const clearAdminSession = () => {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USERNAME_KEY)
  localStorage.removeItem(ROLE_KEY)
}

export const getAdminToken = () => localStorage.getItem(TOKEN_KEY)
export const getAdminUsername = () => localStorage.getItem(USERNAME_KEY)
export const getAdminRole = () => localStorage.getItem(ROLE_KEY)
export const isAdminLoggedIn = () => Boolean(getAdminToken())
