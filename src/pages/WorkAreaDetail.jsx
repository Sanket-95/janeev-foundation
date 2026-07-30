import { Link, Navigate, useParams } from 'react-router-dom'
import { getWorkArea, getWorkAreas } from '../data/api'

export default function WorkAreaDetail() {
  const { slug } = useParams()
  const area = getWorkArea(slug)
  const otherAreas = getWorkAreas().filter((a) => a.slug !== slug)

  if (!area) return <Navigate to="/our-work" replace />

  return (
    <>
      <div className="relative h-72 overflow-hidden sm:h-96">
        <img src={area.image} alt={area.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-950/85 via-primary-950/30 to-transparent" />
        <div className="section-container absolute inset-x-0 bottom-0 pb-8 text-white">
          <h1 className="text-3xl font-extrabold sm:text-4xl">{area.title}</h1>
        </div>
      </div>

      <section className="section-container py-16">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <p className="text-lg leading-relaxed text-primary-900/90">{area.fullDesc}</p>
            <Link
              to="/volunteer"
              className="mt-8 inline-block rounded-full bg-gradient-to-r from-primary-700 to-primary-900 px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:from-primary-800 hover:to-primary-950"
            >
              या उपक्रमात सहभागी व्हा
            </Link>
          </div>

          <aside>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-primary-900/70">इतर कार्यक्षेत्रे</h3>
            <ul className="space-y-2">
              {otherAreas.map((a) => (
                <li key={a.slug}>
                  <Link
                    to={`/our-work/${a.slug}`}
                    className="flex items-center gap-2 rounded-lg border border-primary-100 px-4 py-2.5 text-sm font-semibold text-primary-800 hover:bg-primary-50"
                  >
                    {a.title}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  )
}
