import PageHeader from '../components/PageHeader'
import { getAwards } from '../data/api'

export default function Awards() {
  const awards = getAwards()

  return (
    <>
      <PageHeader title="पुरस्कार व सन्मान" subtitle="संस्थेच्या सामाजिक कार्याची दखल घेत मिळालेले सन्मान" />
      <section className="section-container py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {awards.map((award) => (
            <article key={award.title} className="overflow-hidden rounded-xl border border-primary-100 bg-white shadow-sm">
              <div className="h-1 bg-gradient-to-r from-primary-500 to-accent-500" />
              <img src={award.image} alt={award.title} className="h-56 w-full object-cover" loading="lazy" />
              <div className="p-5">
                <h3 className="text-base font-bold text-primary-900">{award.title}</h3>
                <p className="mt-2 text-sm text-primary-900/80">{award.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
