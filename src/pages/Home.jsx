import { Link } from 'react-router-dom'
import Banner from '../components/Banner'
import Hero from '../components/Hero'
import StatsBar from '../components/StatsBar'
import SectionHeading from '../components/SectionHeading'
import WorkAreaFeature from '../components/WorkAreaFeature'
import { getAbout, getWorkAreas, getAwards } from '../data/api'

export default function Home() {
  const about = getAbout()
  const workAreas = getWorkAreas()
  const awards = getAwards()

  return (
    <>
      <Banner />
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
              <p className="mt-1 text-sm text-primary-900/80">{about.vision.text}</p>
            </div>
            <div className="rounded-xl border border-accent-100 bg-accent-50/60 p-5">
              <h3 className="font-bold text-accent-600">{about.mission.heading}</h3>
              <p className="mt-1 text-sm text-primary-900/80">{about.mission.text}</p>
            </div>
            <Link to="/about" className="inline-block text-sm font-bold text-primary-700 hover:underline">
              संपूर्ण माहिती वाचा →
            </Link>
          </div>
        </div>
      </section>

      {/* Work areas */}
      <section className="bg-gradient-to-b from-primary-50/70 via-primary-50/40 to-transparent py-20">
        <div className="section-container">
          <SectionHeading
            eyebrow="Our Work"
            title="आमचे कार्यक्षेत्रे"
            subtitle="जाणीव फाउंडेशन विविध सामाजिक क्षेत्रांमध्ये कार्यरत आहे. समाजातील गरजू घटकांच्या उन्नतीसाठी आम्ही सतत काम करत आहोत."
          />
          <div className="mt-12 space-y-14 lg:space-y-20">
            {workAreas.map((area, index) => (
              <WorkAreaFeature key={area.slug} area={area} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Awards teaser */}
      <section className="bg-gradient-to-b from-primary-50/70 via-primary-50/40 to-transparent py-20">
        <div className="section-container">
          <SectionHeading eyebrow="Recognition" title="पुरस्कार व सन्मान" center />
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {awards.map((award) => (
              <div key={award.title} className="overflow-hidden rounded-xl border border-primary-100 bg-white shadow-md">
                <div className="h-1 bg-gradient-to-r from-primary-500 to-accent-500" />
                <img src={award.image} alt={award.title} className="h-44 w-full object-cover" loading="lazy" />
                <div className="p-4">
                  <h3 className="text-sm font-bold text-primary-800">{award.title}</h3>
                  <p className="mt-1 text-xs text-primary-900/75">{award.desc}</p>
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
          <p className="mx-auto mt-3 max-w-xl text-primary-100/90">
            स्वयंसेवक बना, देणगी द्या किंवा CSR भागीदार व्हा — समाजासाठी तुमचे योगदान महत्त्वाचे आहे.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/volunteer" className="rounded-full bg-white px-6 py-3 text-sm font-bold text-primary-800 hover:bg-primary-50">
              स्वयंसेवक बना
            </Link>
            <Link to="/donate" className="rounded-full bg-gradient-to-r from-accent-500 to-accent-700 px-6 py-3 text-sm font-bold text-white shadow-md transition-all duration-300 hover:from-accent-600 hover:to-accent-800">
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
