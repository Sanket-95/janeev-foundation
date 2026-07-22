import { Link } from 'react-router-dom'
import { orgInfo } from '../data/siteContent'

export default function Logo({ dark = false }) {
  return (
    <Link to="/" className="flex items-center gap-3 shrink-0">
      <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-accent-400 via-accent-500 to-primary-600 text-2xl shadow-sm">
        <span aria-hidden="true">🌱</span>
      </span>
      <span className="leading-tight text-left">
        <span
          className={`block text-xl font-extrabold tracking-tight ${
            dark ? 'text-white' : 'text-primary-700'
          }`}
        >
          {orgInfo.name}{' '}
          <span className="text-accent-500">{orgInfo.tagline}</span>
        </span>
        <span
          className={`block text-xs font-medium ${
            dark ? 'text-primary-100' : 'text-primary-900/70'
          }`}
        >
          फाउंडेशन, रत्नागिरी
        </span>
      </span>
    </Link>
  )
}
