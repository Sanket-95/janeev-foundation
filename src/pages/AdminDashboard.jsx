import { Link } from 'react-router-dom'
import { getAdminUsername } from '../utils/adminSession'

const sections = [
  { to: '/admin/banners', label: 'बॅनर व्यवस्थापन', desc: 'बॅनर सक्रिय/निष्क्रिय करा किंवा नवीन अपलोड करा' },
  { to: '/admin/gallery', label: 'गॅलरी व्यवस्थापन', desc: 'फोटो व व्हिडिओ जोडा, संपादित करा' },
  { to: '/admin/awards', label: 'पुरस्कार व्यवस्थापन', desc: 'पुरस्कार व सन्मान जोडा, संपादित करा' },
]

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-extrabold text-primary-900">नमस्कार, {getAdminUsername()}</h1>
      <p className="mt-1 text-sm text-primary-900/70">व्यवस्थापनासाठी खालीलपैकी एक विभाग निवडा.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((section) => (
          <Link
            key={section.to}
            to={section.to}
            className="flex flex-col rounded-2xl border border-primary-100 bg-white p-5 shadow-md transition-shadow hover:shadow-lg"
          >
            <p className="font-bold text-primary-900">{section.label}</p>
            <p className="mt-1 flex-1 text-sm text-primary-900/60">{section.desc}</p>
            <span className="mt-3 text-sm font-semibold text-accent-600">व्यवस्थापन करा →</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
