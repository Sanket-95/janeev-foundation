import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import Logo from './Logo'
import { orgInfo } from '../data/siteContent'
import { workAreas } from '../data/workAreas'

const navLinkClass = ({ isActive }) =>
  `px-3 py-2 text-sm font-semibold rounded-md transition-colors ${
    isActive
      ? 'text-accent-600'
      : 'text-primary-900 hover:text-accent-600'
  }`

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [workOpen, setWorkOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 shadow-sm">
      {/* Top utility bar */}
      <div className="hidden bg-primary-800 text-primary-50 md:block">
        <div className="section-container flex items-center justify-between py-1.5 text-xs">
          <div className="flex items-center gap-4">
            <a href={`tel:${orgInfo.phone}`} className="flex items-center gap-1.5 hover:text-accent-300">
              📞 {orgInfo.phone}
            </a>
            <a href={`mailto:${orgInfo.email}`} className="flex items-center gap-1.5 hover:text-accent-300">
              ✉️ {orgInfo.email}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/gallery" className="hover:text-accent-300">गॅलरी</Link>
            <Link to="/news-events" className="hover:text-accent-300">बातम्या</Link>
            <Link to="/contact" className="hover:text-accent-300">संपर्क</Link>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="bg-white">
        <div className="section-container flex items-center justify-between py-2.5">
          <Logo />

          <nav className="hidden items-center gap-0.5 lg:flex">
            <NavLink to="/" end className={navLinkClass}>मुखपृष्ठ</NavLink>
            <NavLink to="/about" className={navLinkClass}>आमच्याबदल</NavLink>

            <div
              className="relative"
              onMouseEnter={() => setWorkOpen(true)}
              onMouseLeave={() => setWorkOpen(false)}
            >
              <NavLink to="/our-work" className={navLinkClass}>आमचे कार्य ▾</NavLink>
              {workOpen && (
                <div className="absolute left-0 top-full w-64 rounded-lg border border-primary-100 bg-white py-2 shadow-lg">
                  {workAreas.map((area) => (
                    <Link
                      key={area.slug}
                      to={`/our-work/${area.slug}`}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-primary-900 hover:bg-primary-50 hover:text-accent-600"
                    >
                      <span>{area.icon}</span>
                      {area.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/gallery" className={navLinkClass}>गॅलरी</NavLink>
            <NavLink to="/media-coverage" className={navLinkClass}>माध्यमे</NavLink>
            <NavLink to="/awards" className={navLinkClass}>पुरस्कार</NavLink>
            <NavLink to="/csr-partnership" className={navLinkClass}>CSR सहकार्य</NavLink>
            <NavLink to="/volunteer" className={navLinkClass}>स्वयंसेवक बना</NavLink>
            <NavLink to="/news-events" className={navLinkClass}>बातम्या</NavLink>
          </nav>

          <div className="hidden lg:block">
            <Link
              to="/contact"
              className="rounded-full bg-primary-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-600"
            >
              संपर्क साधा
            </Link>
          </div>

          <button
            className="rounded-md p-2 text-primary-800 lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="मेनू उघडा"
          >
            <span className="text-2xl">{mobileOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="border-t border-primary-100 bg-white lg:hidden">
          <nav className="section-container flex flex-col py-2">
            <Link onClick={() => setMobileOpen(false)} to="/" className="py-2.5 text-sm font-semibold text-primary-900">मुखपृष्ठ</Link>
            <Link onClick={() => setMobileOpen(false)} to="/about" className="py-2.5 text-sm font-semibold text-primary-900">आमच्याबदल</Link>
            <Link onClick={() => setMobileOpen(false)} to="/our-work" className="py-2.5 text-sm font-semibold text-primary-900">आमचे कार्य</Link>
            {workAreas.map((area) => (
              <Link
                key={area.slug}
                onClick={() => setMobileOpen(false)}
                to={`/our-work/${area.slug}`}
                className="py-1.5 pl-4 text-sm text-primary-800"
              >
                {area.icon} {area.title}
              </Link>
            ))}
            <Link onClick={() => setMobileOpen(false)} to="/gallery" className="py-2.5 text-sm font-semibold text-primary-900">गॅलरी</Link>
            <Link onClick={() => setMobileOpen(false)} to="/media-coverage" className="py-2.5 text-sm font-semibold text-primary-900">माध्यमे</Link>
            <Link onClick={() => setMobileOpen(false)} to="/awards" className="py-2.5 text-sm font-semibold text-primary-900">पुरस्कार</Link>
            <Link onClick={() => setMobileOpen(false)} to="/csr-partnership" className="py-2.5 text-sm font-semibold text-primary-900">CSR सहकार्य</Link>
            <Link onClick={() => setMobileOpen(false)} to="/volunteer" className="py-2.5 text-sm font-semibold text-primary-900">स्वयंसेवक बना</Link>
            <Link onClick={() => setMobileOpen(false)} to="/news-events" className="py-2.5 text-sm font-semibold text-primary-900">बातम्या</Link>
            <Link
              onClick={() => setMobileOpen(false)}
              to="/contact"
              className="mt-2 rounded-full bg-primary-700 px-5 py-2.5 text-center text-sm font-semibold text-white"
            >
              संपर्क साधा
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
