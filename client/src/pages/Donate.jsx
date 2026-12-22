import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import SectionHeading from '../components/SectionHeading'
import { getOrgInfo } from '../data/api'

const impact = [
  { amount: '₹500', desc: '१ विद्यार्थ्याला शैक्षणिक साहित्य' },
  { amount: '₹1,500', desc: '१ आरोग्य तपासणी शिबिर सहाय्य' },
  { amount: '₹5,000', desc: '१ गावात वृक्षारोपण उपक्रम' },
  { amount: '₹10,000', desc: 'आपत्तीग्रस्त कुटुंबाला संपूर्ण मदत' },
]

export default function Donate() {
  const org = getOrgInfo()

  return (
    <>
      <PageHeader
        title="देणगी द्या"
        subtitle="तुमची देणगी समाजातील गरजू घटकांच्या आयुष्यात सकारात्मक बदल घडवते"
      />

      <section className="section-container py-16">
        <SectionHeading eyebrow="Your Contribution" title="तुमच्या देणगीचा परिणाम" center />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {impact.map((item) => (
            <div key={item.amount} className="rounded-xl border border-primary-100 bg-white p-6 text-center shadow-md">
              <p className="text-2xl font-extrabold text-accent-600">{item.amount}</p>
              <p className="mt-2 text-sm text-primary-900/80">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary-50/50 py-16">
        <div className="section-container grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-2xl font-extrabold text-primary-900">देणगी कशी द्यावी?</h2>
            <p className="mt-3 text-primary-900/80">
              बँक हस्तांतरण, UPI किंवा धनादेशाद्वारे देणगी स्वीकारली जाते. अचूक बँक तपशील व पावतीसाठी
              कृपया आमच्याशी थेट संपर्क साधा — आमची टीम तुम्हाला संपूर्ण मदत करेल.
            </p>
            <ul className="mt-5 list-inside list-disc space-y-2 text-sm text-primary-900/80 marker:text-primary-500">
              <li>80G अंतर्गत करसवलतीचा लाभ</li>
              <li>प्रत्येक देणगीची अधिकृत पावती</li>
              <li>पारदर्शक निधी विनियोग अहवाल</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={`tel:${org.phone}`}
                className="rounded-full bg-gradient-to-r from-primary-700 to-primary-900 px-6 py-3 text-sm font-bold text-white shadow-md transition-all duration-300 hover:from-primary-800 hover:to-primary-950"
              >
                {org.phone}
              </a>
              <Link
                to="/contact"
                className="rounded-full bg-gradient-to-r from-accent-500 to-accent-700 px-6 py-3 text-sm font-bold text-white shadow-md transition-all duration-300 hover:from-accent-600 hover:to-accent-800"
              >
                संपर्क फॉर्म भरा
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-primary-100 bg-white p-8 shadow-md">
            <h3 className="font-bold text-primary-800">नोंदणी तपशील</h3>
            <ul className="mt-3 space-y-2 text-sm text-primary-900/80">
              {org.registrations.map((reg) => (
                <li key={reg} className="flex items-center gap-2">
                  <span className="text-primary-600">●</span> {reg}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-primary-900/70">
              सर्व देणग्या नियमांनुसार नोंदणीकृत खात्यात स्वीकारल्या जातात.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
