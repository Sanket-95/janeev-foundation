import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { getScrollDirection } from '../utils/scrollDirection'

// One alternating image/text row per work area — image on the right for
// odd positions (1st, 3rd, 5th...), left for even positions, with the
// image taking the larger share of the row.
//
// The accent bar reveals left-to-right or right-to-left to match which
// side the photo is on, and flips direction when the row is scrolled
// past going up instead of down (re-triggers every time it crosses the
// viewport, either way).
export default function WorkAreaFeature({ area, index }) {
  const imageOnLeft = index % 2 === 1
  const rowRef = useRef(null)
  const [revealed, setRevealed] = useState(false)
  const [origin, setOrigin] = useState('left')

  useEffect(() => {
    const el = rowRef.current
    if (!el) return

    // Scrolling down: line grows toward the photo's side. Text-left/photo-right
    // rows reveal left-to-right; text-right/photo-left rows reveal right-to-left.
    const naturalLtr = !imageOnLeft

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const scrollingUp = getScrollDirection() === 'up'
          const ltr = scrollingUp ? !naturalLtr : naturalLtr
          setOrigin(ltr ? 'left' : 'right')
          setRevealed(true)
        } else {
          setRevealed(false)
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [imageOnLeft])

  return (
    <div
      ref={rowRef}
      className={`flex flex-col gap-6 lg:items-center lg:gap-12 ${
        imageOnLeft ? 'lg:flex-row-reverse' : 'lg:flex-row'
      }`}
    >
      <div className="lg:basis-3/5">
        <img
          src={area.image}
          alt={area.title}
          className="aspect-[16/10] w-full rounded-2xl object-cover shadow-xl"
          loading="lazy"
        />
      </div>
      <div className="lg:basis-2/5">
        <span
          className={`block h-1.5 w-14 rounded-full ${area.color} transition-transform duration-700 ease-out`}
          style={{ transformOrigin: origin, transform: revealed ? 'scaleX(1)' : 'scaleX(0)' }}
        />
        <span className="mt-4 inline-block rounded-md bg-gray-100 px-3 py-1 text-xs font-semibold text-primary-700">
          {area.shortDesc}
        </span>
        <h3 className="mt-3 text-2xl font-extrabold text-primary-900">{area.title}</h3>
        <p className="mt-3 leading-relaxed text-primary-900/80">{area.fullDesc}</p>
        <Link
          to={`/our-work/${area.slug}`}
          className="mt-4 inline-block text-sm font-bold text-accent-600 hover:underline"
        >
          अधिक वाचा →
        </Link>
      </div>
    </div>
  )
}
