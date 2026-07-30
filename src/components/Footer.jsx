import { Link } from 'react-router-dom'
import Logo from './Logo'
import WhatsAppIcon from './WhatsAppIcon'
import { FacebookIcon, InstagramIcon, YouTubeIcon } from './SocialIcons'
import { orgInfo } from '../data/siteContent'
import { workAreas } from '../data/workAreas'

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-primary-50">
      <div className="section-container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo dark />
          <p className="mt-4 text-sm leading-relaxed text-primary-100/80">
            {orgInfo.shortLine}
          </p>
          <div className="mt-5 flex gap-3">
            <a href={orgInfo.social.facebook} aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-accent-500">
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a href={orgInfo.social.instagram} aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-accent-500">
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a href={orgInfo.social.youtube} aria-label="YouTube" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-accent-500">
              <YouTubeIcon className="h-4 w-4" />
            </a>
            <a href={orgInfo.social.whatsapp} aria-label="WhatsApp" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-[#25D366]">
              <WhatsAppIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-accent-300">आमचे कार्य</h4>
          <ul className="space-y-2 text-sm text-primary-100/90">
            {workAreas.map((area) => (
              <li key={area.slug}>
                <Link to={`/our-work/${area.slug}`} className="hover:text-white">{area.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-accent-300">संस्था</h4>
          <ul className="space-y-2 text-sm text-primary-100/90">
            <li><Link to="/about" className="hover:text-white">आमच्याबदल</Link></li>
            <li><Link to="/gallery" className="hover:text-white">गॅलरी</Link></li>
            <li><Link to="/media-coverage" className="hover:text-white">प्रसार माध्यमे</Link></li>
            <li><Link to="/awards" className="hover:text-white">पुरस्कार व सन्मान</Link></li>
            <li><Link to="/csr-partnership" className="hover:text-white">CSR सहकार्य</Link></li>
            <li><Link to="/volunteer" className="hover:text-white">स्वयंसेवक नोंदणी</Link></li>
          </ul>
          <p className="mt-4 text-xs text-primary-100/75">
            नोंदणी: {orgInfo.registrations.join(', ')}
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-accent-300">संपर्क</h4>
          <ul className="space-y-2 text-sm text-primary-100/90">
            <li><a href={`tel:${orgInfo.phone}`} className="hover:text-white">{orgInfo.phone}</a></li>
            <li><a href={`mailto:${orgInfo.email}`} className="hover:text-white break-all">{orgInfo.email}</a></li>
            <li>{orgInfo.address}</li>
          </ul>
          <Link
            to="/donate"
            className="mt-5 inline-block rounded-full bg-gradient-to-r from-accent-500 to-accent-700 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:from-accent-600 hover:to-accent-800"
          >
            देणगी द्या
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <div className="section-container flex flex-col items-center justify-between gap-2 text-xs text-primary-100/80 sm:flex-row">
          <p>© {new Date().getFullYear()} {orgInfo.fullName}. सर्व हक्क राखीव.</p>
          <p>समाजासाठी, समाजाकडून.</p>
        </div>
      </div>
    </footer>
  )
}
