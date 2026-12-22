import { useEffect, useState } from 'react'
import { getAllBanners, toggleBanner, deleteBanner } from '../data/api'
import BannerUploadForm from '../components/BannerUploadForm'

const MAX_ACTIVE = 5

// Matches the backend's strict `is_active = 1` check exactly (not a
// truthy check) — a stray non-1/0 value in the DB must never read as
// "active" here when the server wouldn't count or serve it as such.
const isActive = (banner) => banner.is_active === 1

export default function BannerManager() {
  const [banners, setBanners] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showUpload, setShowUpload] = useState(false)

  const loadBanners = () => {
    setLoading(true)
    getAllBanners()
      .then((data) => {
        setBanners(data)
        setError('')
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(loadBanners, [])

  const activeCount = banners.filter(isActive).length

  const handleToggle = async (srNo) => {
    setError('')
    const result = await toggleBanner(srNo)
    if (!result.ok) {
      setError(result.error)
      return
    }
    setBanners((prev) =>
      prev
        .map((b) => (b.sr_no === srNo ? { ...b, is_active: result.isActive } : b))
        .sort((a, b) => b.is_active - a.is_active),
    )
  }

  const handleUploaded = () => {
    setShowUpload(false)
    loadBanners()
  }

  const handleDelete = async (banner) => {
    const confirmed = window.confirm(`"${banner.banner_name}" कायमचे हटवायचे? ही क्रिया परत करता येणार नाही.`)
    if (!confirmed) return

    setError('')
    const result = await deleteBanner(banner.sr_no)
    if (!result.ok) {
      setError(result.error)
      return
    }
    setBanners((prev) => prev.filter((b) => b.sr_no !== banner.sr_no))
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-primary-900">बॅनर व्यवस्थापन</h1>
          <p className="mt-1 text-sm text-primary-900/70">
            सक्रिय बॅनर: <span className="font-bold text-primary-700">{activeCount}</span> / {MAX_ACTIVE}
          </p>
        </div>
        <button
          onClick={() => setShowUpload((v) => !v)}
          className="rounded-full bg-gradient-to-r from-primary-700 to-primary-900 px-5 py-2.5 text-sm font-bold text-white shadow-md hover:from-primary-800 hover:to-primary-950"
        >
          {showUpload ? 'यादी पहा' : '+ नवीन बॅनर अपलोड करा'}
        </button>
      </div>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p>
      )}

      {showUpload ? (
        <div className="mt-6">
          <BannerUploadForm onUploaded={handleUploaded} onCancel={() => setShowUpload(false)} />
        </div>
      ) : loading ? (
        <p className="mt-8 text-sm text-primary-900/60">लोड होत आहे...</p>
      ) : (
        <div className="mt-6 space-y-3">
          {banners.map((banner) => (
            <div
              key={banner.sr_no}
              className="flex flex-col gap-3 rounded-xl border border-primary-100 bg-white p-3 shadow-md sm:flex-row sm:items-center"
            >
              <img
                src={banner.image}
                alt={banner.banner_name}
                className="h-16 w-full rounded-lg object-cover sm:w-32"
              />
              <div className="flex-1">
                <p className="text-sm font-bold text-primary-900">{banner.banner_name}</p>
                <p className="text-xs text-primary-900/60">प्रकाशक: {banner.publisher_name}</p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    isActive(banner)
                      ? 'bg-primary-100 text-primary-700'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {isActive(banner) ? 'सक्रिय' : 'निष्क्रिय'}
                </span>
                <button
                  onClick={() => handleToggle(banner.sr_no)}
                  disabled={!isActive(banner) && activeCount >= MAX_ACTIVE}
                  className="rounded-full border border-primary-300 px-4 py-1.5 text-xs font-semibold text-primary-800 hover:bg-primary-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {isActive(banner) ? 'निष्क्रिय करा' : 'सक्रिय करा'}
                </button>
                <button
                  onClick={() => handleDelete(banner)}
                  className="rounded-full border border-red-200 px-4 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                >
                  हटवा
                </button>
              </div>
            </div>
          ))}
          {banners.length === 0 && (
            <p className="text-sm text-primary-900/60">अजून कोणतेही बॅनर नाहीत.</p>
          )}
        </div>
      )}
    </div>
  )
}
