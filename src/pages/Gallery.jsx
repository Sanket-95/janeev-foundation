import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import PhotoCard from '../components/PhotoCard'
import { getGalleryItems, getGalleryCategories } from '../data/api'

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('सर्व')
  const items = getGalleryItems()
  const categories = getGalleryCategories()

  const filtered =
    activeCategory === 'सर्व' ? items : items.filter((item) => item.category === activeCategory)

  return (
    <>
      <PageHeader
        title="गॅलरी"
        subtitle="आमच्या मागील सामाजिक उपक्रमांची क्षणचित्रे"
      />
      <section className="section-container py-16">
        <div className="mb-10 flex flex-wrap justify-center gap-2">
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
          {filtered.map((item) => (
            <PhotoCard key={item.label} {...item} />
          ))}
        </div>
      </section>
    </>
  )
}
