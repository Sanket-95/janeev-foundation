import { getBanners } from '../data/api'

// Renders the first banner cropped into a fixed rectangular strip (not
// the image's full native height) so it reads as a banner, not a
// full-screen photo. Ready for a carousel later: swap the single render
// below for a cycling index over `banners`.
export default function Banner() {
  const banners = getBanners()
  const banner = banners[0]

  if (!banner) return null

  return (
    <div className="aspect-[16/9] max-h-48 w-full overflow-hidden sm:aspect-[2/1] sm:max-h-72 lg:max-h-80">
      <img
        src={banner.image}
        alt={banner.alt}
        className="h-full w-full object-cover object-center"
        loading="eager"
      />
    </div>
  )
}
