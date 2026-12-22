import PageHeader from '../components/PageHeader'
import SectionHeading from '../components/SectionHeading'
import teamPhoto from '../assets/images/team-photo.jpg'
import { getAbout, getOrgInfo } from '../data/api'

export default function About() {
  const about = getAbout()
  const org = getOrgInfo()

  return (
    <>
      <PageHeader title={about.heading} subtitle={about.subheading} />

      <section className="section-container py-16">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading title={about.subheading} />
            <p className="mt-4 leading-relaxed text-primary-900/90">{about.intro}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {org.registrations.map((reg) => (
                <span key={reg} className="rounded-full bg-primary-100 px-3 py-1 text-xs font-bold text-primary-700">
                  {reg}
                </span>
              ))}
            </div>
          </div>
          <img src={teamPhoto} alt="जाणीव फाउंडेशन टीम" className="rounded-2xl object-cover shadow-xl" />
        </div>
      </section>

      <section className="bg-primary-50/50 py-16">
        <div className="section-container">
          <SectionHeading title={about.journeyHeading} center />
          <div className="mx-auto mt-8 max-w-3xl space-y-5">
            {about.journey.map((para, i) => (
              <p key={i} className="text-center leading-relaxed text-primary-900/90">
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="section-container py-16">
        <div className="grid gap-8 sm:grid-cols-2">
          <div className="rounded-2xl border border-primary-100 bg-white p-8 shadow-md">
            <span className="inline-block h-1.5 w-14 rounded-full bg-primary-600" />
            <h3 className="mt-4 text-xl font-bold text-primary-800">{about.vision.heading}</h3>
            <p className="mt-2 leading-relaxed text-primary-900/80">{about.vision.text}</p>
          </div>
          <div className="rounded-2xl border border-accent-100 bg-white p-8 shadow-md">
            <span className="inline-block h-1.5 w-14 rounded-full bg-accent-500" />
            <h3 className="mt-4 text-xl font-bold text-accent-600">{about.mission.heading}</h3>
            <p className="mt-2 leading-relaxed text-primary-900/80">{about.mission.text}</p>
          </div>
        </div>
      </section>
    </>
  )
}
