import PageHeader from '../components/PageHeader'
import { getMediaCoverage } from '../data/api'

export default function MediaCoverage() {
  const coverage = getMediaCoverage()

  return (
    <>
      <PageHeader
        title="माध्यमांतील बातम्या"
        subtitle="जाणीव फाउंडेशनच्या सामाजिक कार्याची वृत्तपत्रांनी घेतलेली दखल"
      />
      <section className="section-container py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {coverage.map((item) => (
            <article key={item.title} className="overflow-hidden rounded-xl border border-primary-100 bg-white shadow-md">
              <div className="h-1 bg-gradient-to-r from-primary-500 to-accent-500" />
              <img src={item.image} alt={item.title} className="h-64 w-full object-cover object-top" loading="lazy" />
              <div className="p-4">
                <h3 className="text-sm font-bold leading-snug text-primary-900">{item.title}</h3>
                <p className="mt-1 text-xs font-medium text-primary-900/70">{item.source}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
