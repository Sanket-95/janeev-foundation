import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import PhotoCard from '../components/PhotoCard'
import VideoCard from '../components/VideoCard'
import { getGalleryItems, getGalleryCategories, getGalleryVideos } from '../data/api'

export default function Gallery() {
  const [mediaType, setMediaType] = useState('photo')
  const [activeCategory, setActiveCategory] = useState('सर्व')
  const photos = getGalleryItems()
  const videos = getGalleryVideos()
  const categories = getGalleryCategories()

  const items = mediaType === 'photo' ? photos : videos
  const filtered =
    activeCategory === 'सर्व' ? items : items.filter((item) => item.category === activeCategory)

  const handleMediaChange = (type) => {
    setMediaType(type)
    setActiveCategory('सर्व')
  }

  return (
    <>
      <PageHeader
        compact
        title="गॅलरी"
        subtitle="आमच्या मागील सामाजिक उपक्रमांची क्षणचित्रे"
      />
      <section className="section-container pb-16 pt-6">
        <div className="mb-4 flex justify-end">
          <div className="inline-flex rounded-full bg-primary-50 p-1">
            <button
              onClick={() => handleMediaChange('photo')}
              className={`rounded-full px-5 py-1.5 text-sm font-semibold transition-colors ${
                mediaType === 'photo' ? 'bg-primary-700 text-white' : 'text-primary-800 hover:bg-primary-100'
              }`}
            >
              फोटो
            </button>
            <button
              onClick={() => handleMediaChange('video')}
              className={`rounded-full px-5 py-1.5 text-sm font-semibold transition-colors ${
                mediaType === 'video' ? 'bg-primary-700 text-white' : 'text-primary-800 hover:bg-primary-100'
              }`}
            >
              व्हिडिओ
            </button>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                activeCategory === cat
                  ? 'bg-primary-700 text-white'
                  : 'bg-primary-50 text-primary-800 hover:bg-primary-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {mediaType === 'photo'
            ? filtered.map((item) => <PhotoCard key={item.label} {...item} />)
            : filtered.map((item) => <VideoCard key={item.label} {...item} />)}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-sm text-primary-900/60">या श्रेणीत सध्या काही उपलब्ध नाही.</p>
        )}
      </section>
    </>
  )
}
