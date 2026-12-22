import { useEffect, useState } from 'react'
import { getBanners } from '../data/api'

const CROSSFADE_INTERVAL_MS = 5000

// Fetches the banner list (DB-backed, with a local fallback baked into
// getBanners) and crossfades between them. Single-banner case renders
// statically — no point animating one image against itself.
export default function Banner() {
  const [banners, setBanners] = useState([])
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    let cancelled = false
    getBanners().then((result) => {
      if (!cancelled) setBanners(result)
    })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (banners.length < 2) return undefined
    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % banners.length)
    }, CROSSFADE_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [banners.length])

  if (banners.length === 0) return null

  return (
    <div className="relative aspect-[16/9] max-h-48 w-full overflow-hidden sm:aspect-[2/1] sm:max-h-72 lg:max-h-80">
      {banners.map((banner, index) => (
        <img
          key={banner.image}
          src={banner.image}
          alt={banner.alt}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity ease-[cubic-bezier(0.45,0,0.15,1)] duration-[1800ms] will-change-[opacity] ${
            index === activeIndex ? 'opacity-100' : 'opacity-0'
          }`}
          loading={index === 0 ? 'eager' : 'lazy'}
        />
      ))}
    </div>
  )
}
