import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import StatsBar from '../components/StatsBar'
import SectionHeading from '../components/SectionHeading'
import WorkAreaCard from '../components/WorkAreaCard'
import PhotoCard from '../components/PhotoCard'
import { getAbout, getWorkAreas, getGalleryItems, getAwards } from '../data/api'

export default function Home() {
  const about = getAbout()
  const workAreas = getWorkAreas()
  const featuredWork = getGalleryItems().slice(0, 8)
  const awards = getAwards()

  return (
    <>
      <Hero />
      <StatsBar />

      {/* About summary */}
      <section className="section-container py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            eyebrow="आमच्याबदल"
            title={about.subheading}
            subtitle={about.intro}
          />
          <div className="space-y-4">
            <div className="rounded-xl border border-primary-100 bg-primary-50/60 p-5">
              <h3 className="font-bold text-primary-700">{about.vision.heading}</h3>
              <p className="mt-1 text-sm text-primary-900/70">{about.vision.text}</p>
            </div>
            <div className="rounded-xl border border-accent-100 bg-accent-50/60 p-5">
              <h3 className="font-bold text-accent-600">{about.mission.heading}</h3>
              <p className="mt-1 text-sm text-primary-900/70">{about.mission.text}</p>
            </div>
            <Link to="/about" className="inline-block text-sm font-bold text-primary-700 hover:underline">
              संपूर्ण माहिती वाचा →
            </Link>
          </div>
        </div>
      </section>

      {/* Work areas */}
      <section className="bg-primary-50/50 py-20">
        <div className="section-container">
          <SectionHeading
            eyebrow="Our Work"
            title="आमचे कार्यक्षेत्रे"
            subtitle="जाणीव फाउंडेशन विविध सामाजिक क्षेत्रांमध्ये कार्यरत आहे. समाजातील गरजू घटकांच्या उन्नतीसाठी आम्ही सतत काम करत आहोत."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {workAreas.map((area) => (
              <WorkAreaCard key={area.slug} area={area} />
            ))}
          </div>
        </div>
      </section>

      {/* Past work gallery preview */}
      <section className="section-container py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="आमचे कार्य"
            title="आमचे मागील उपक्रम"
            subtitle="काही निवडक क्षणचित्रे — प्रत्येक फोटो एका सामाजिक बदलाची कहाणी सांगतो."
          />
          <Link to="/gallery" className="text-sm font-bold text-primary-700 hover:underline">
            संपूर्ण गॅलरी पहा →
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredWork.map((item) => (
            <PhotoCard key={item.label} {...item} />
          ))}
        </div>
      </section>

      {/* Awards teaser */}
      <section className="bg-primary-50/50 py-20">
        <div className="section-container">
          <SectionHeading eyebrow="Recognition" title="पुरस्कार व सन्मान" center />
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {awards.map((award) => (
              <div key={award.title} className="overflow-hidden rounded-xl border border-primary-100 bg-white shadow-sm">
                <img src={award.image} alt={award.title} className="h-44 w-full object-cover" loading="lazy" />
                <div className="p-4">
                  <h3 className="text-sm font-bold text-primary-800">{award.title}</h3>
                  <p className="mt-1 text-xs text-primary-900/60">{award.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="bg-gradient-to-r from-primary-700 to-primary-900 py-16 text-center text-white">
        <div className="section-container">
          <h2 className="text-3xl font-extrabold sm:text-4xl">चला, एकत्र बदल घडवूया</h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-100/85">
            स्वयंसेवक बना, देणगी द्या किंवा CSR भागीदार व्हा — समाजासाठी तुमचे योगदान महत्त्वाचे आहे.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/volunteer" className="rounded-full bg-white px-6 py-3 text-sm font-bold text-primary-800 hover:bg-primary-50">
              स्वयंसेवक बना
            </Link>
            <Link to="/donate" className="rounded-full bg-accent-500 px-6 py-3 text-sm font-bold text-white hover:bg-accent-600">
              देणगी द्या
            </Link>
            <Link to="/csr-partnership" className="rounded-full border-2 border-white px-6 py-3 text-sm font-bold text-white hover:bg-white/10">
              CSR सहकार्य
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
