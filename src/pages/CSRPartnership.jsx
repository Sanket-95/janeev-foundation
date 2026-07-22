import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import SectionHeading from '../components/SectionHeading'
import { getOrgInfo, getWorkAreas } from '../data/api'

const benefits = [
  { icon: '📜', text: '12AA व 80G अंतर्गत करसवलतीचा लाभ' },
  { icon: '🏛️', text: 'CSR व NITI Aayog नोंदणीकृत संस्था' },
  { icon: '📊', text: 'प्रत्येक उपक्रमाचा पारदर्शक अहवाल व परिणाम मोजमाप' },
  { icon: '🤝', text: 'ग्रामीण भागात थेट व दीर्घकालीन सामाजिक प्रभाव' },
]

export default function CSRPartnership() {
  const org = getOrgInfo()
  const workAreas = getWorkAreas()

  return (
    <>
      <PageHeader
        title="CSR सहकार्य"
        subtitle="तुमच्या कंपनीच्या सामाजिक जबाबदारीला जाणीव फाउंडेशनसोबत जोडा"
      />

      <section className="section-container py-16">
        <SectionHeading
          eyebrow="Partner with us"
          title="CSR भागीदारीचे फायदे"
          subtitle={`${org.fullName} ही नोंदणीकृत संस्था असून, CSR निधीचा प्रभावी व पारदर्शक विनियोग सुनिश्चित करते.`}
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <div key={b.text} className="rounded-xl border border-primary-100 bg-white p-6 text-center shadow-sm">
              <span className="text-3xl">{b.icon}</span>
              <p className="mt-3 text-sm font-semibold text-primary-900/80">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary-50/50 py-16">
        <div className="section-container">
          <SectionHeading title="CSR निधीसाठी उपलब्ध कार्यक्षेत्रे" center />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {workAreas.map((area) => (
              <span
                key={area.slug}
                className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary-800 shadow-sm"
              >
                {area.icon} {area.title}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section-container py-16 text-center">
        <h2 className="text-2xl font-extrabold text-primary-900 sm:text-3xl">
          CSR भागीदारीबाबत चर्चा करायची आहे?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-primary-900/70">
          आमची टीम तुमच्या कंपनीसाठी योग्य उपक्रम आणि परिणाम अहवाल तयार करण्यास मदत करेल.
        </p>
        <Link
          to="/contact"
          className="mt-6 inline-block rounded-full bg-primary-700 px-6 py-3 text-sm font-bold text-white hover:bg-primary-800"
        >
          संपर्क साधा
        </Link>
      </section>
    </>
  )
}
