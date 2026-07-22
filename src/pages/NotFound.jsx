import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="section-container flex flex-col items-center justify-center py-32 text-center">
      <span className="text-6xl">🌱</span>
      <h1 className="mt-4 text-3xl font-extrabold text-primary-900">पान सापडले नाही</h1>
      <p className="mt-2 text-primary-900/70">तुम्ही शोधत असलेले पान अस्तित्वात नाही.</p>
      <Link to="/" className="mt-6 rounded-full bg-primary-700 px-6 py-3 text-sm font-bold text-white hover:bg-primary-800">
        मुखपृष्ठावर जा
      </Link>
    </div>
  )
}
