import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { getAdminUsername, getAdminRole, clearAdminSession } from '../utils/adminSession'

const navItems = [
  { to: '/admin', label: 'डॅशबोर्ड', end: true },
  { to: '/admin/banners', label: 'बॅनर व्यवस्थापन' },
  { to: '/admin/gallery', label: 'गॅलरी व्यवस्थापन' },
  { to: '/admin/awards', label: 'पुरस्कार व्यवस्थापन' },
]

const navLinkClass = ({ isActive }) =>
  `block rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
    isActive ? 'bg-primary-700 text-white' : 'text-primary-100 hover:bg-primary-800'
  }`

export default function AdminLayout() {
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleLogout = () => {
    clearAdminSession()
    navigate('/login')
  }

  const account = (
    <div className="border-t border-primary-800 p-4">
      <p className="truncate px-2 text-xs text-primary-200">
        {getAdminUsername()}
        {getAdminRole() && <span className="ml-1 text-primary-300">({getAdminRole()})</span>}
      </p>
      <button
        onClick={handleLogout}
        className="mt-2 w-full rounded-lg px-4 py-2 text-left text-sm font-semibold text-primary-100 hover:bg-primary-800"
      >
        लॉगआऊट
      </button>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-primary-50/40">
      {/* Sidebar — desktop */}
      <aside className="hidden w-64 shrink-0 flex-col bg-primary-900 lg:flex">
        <div className="p-6">
          <span className="text-lg font-extrabold text-white">जाणीव फाउंडेशन</span>
          <p className="mt-0.5 text-xs text-primary-200">प्रशासक पॅनल</p>
        </div>
        <nav className="flex-1 space-y-1 px-3">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        {account}
      </aside>

      <div className="flex flex-1 flex-col">
        {/* Top bar — mobile only */}
        <div className="flex items-center justify-between border-b border-primary-100 bg-white px-4 py-3 lg:hidden">
          <div>
            <span className="text-base font-extrabold text-primary-900">जाणीव फाउंडेशन</span>
            <p className="text-xs text-primary-900/60">प्रशासक पॅनल</p>
          </div>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-md p-2 text-primary-800"
            aria-label="मेनू उघडा"
          >
            <span className="text-2xl">{mobileOpen ? '✕' : '☰'}</span>
          </button>
        </div>

        {mobileOpen && (
          <div className="flex flex-col bg-primary-900 px-3 py-3 lg:hidden">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={navLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
            {account}
          </div>
        )}

        <main className="flex-1 p-4 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
