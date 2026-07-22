import { Link } from 'react-router-dom'
import heroImage from '../assets/images/education-tree-plantation.jpg'
import { orgInfo } from '../data/siteContent'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-accent-50 pb-20 pt-12 sm:pt-16">
      <div className="section-container grid items-center gap-10 lg:grid-cols-2">
        <div>
          <span className="inline-block rounded-full bg-primary-100 px-4 py-1.5 text-sm font-bold text-primary-700">
            {orgInfo.fullName}
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight text-primary-800 sm:text-5xl">
            जाणीव {orgInfo.tagline}
          </h1>
          <p className="mt-3 text-xl font-semibold text-primary-900/80">
            {orgInfo.shortLine}
          </p>
          <p className="mt-4 max-w-xl text-primary-900/70">
            शिक्षण, आरोग्य, पर्यावरण, कौशल्य विकास आणि सामाजिक उपक्रमांसाठी समर्पित{' '}
            <span className="font-bold text-accent-600">{orgInfo.yearsActive} वर्षे</span>
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/about"
              className="rounded-full bg-primary-700 px-6 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-primary-800"
            >
              आमच्याबदल अधिक जाणून घ्या
            </Link>
            <Link
              to="/donate"
              className="rounded-full bg-accent-500 px-6 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-accent-600"
            >
              देणगी द्या
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-accent-200/50 blur-2xl" />
          <img
            src={heroImage}
            alt="जाणीव फाउंडेशनचे विद्यार्थी वृक्षारोपण करताना"
            className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-2xl"
          />
        </div>
      </div>
    </section>
  )
}
