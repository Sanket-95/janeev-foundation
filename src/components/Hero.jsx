import { Link } from 'react-router-dom'
import { orgInfo } from '../data/siteContent'

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-primary-50 via-white to-accent-50 py-12 text-center sm:py-16">
      <div className="section-container flex flex-col items-center">
        <h1 className="text-4xl font-extrabold leading-tight text-primary-800 sm:text-5xl">
          जाणीव फाउंडेशन रत्नागिरी
        </h1>
        <p className="mt-3 text-xl font-semibold text-primary-900/90">
          {orgInfo.shortLine}
        </p>
        <p className="mt-4 max-w-xl text-primary-900/80">
          शिक्षण, आरोग्य, पर्यावरण, कौशल्य विकास आणि सामाजिक उपक्रमांसाठी समर्पित{' '}
          <span className="font-bold text-accent-600">{orgInfo.yearsActive} वर्षे</span>
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/about"
            className="rounded-full bg-gradient-to-r from-primary-700 to-primary-900 px-6 py-3 text-sm font-bold text-white shadow-md transition-all duration-300 hover:from-primary-800 hover:to-primary-950"
          >
            आमच्याबदल अधिक जाणून घ्या
          </Link>
          <Link
            to="/donate"
            className="rounded-full bg-gradient-to-r from-accent-500 to-accent-700 px-6 py-3 text-sm font-bold text-white shadow-md transition-all duration-300 hover:from-accent-600 hover:to-accent-800"
          >
            देणगी द्या
          </Link>
        </div>
      </div>
    </section>
  )
}
