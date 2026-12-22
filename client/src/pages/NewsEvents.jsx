import PageHeader from '../components/PageHeader'
import SectionHeading from '../components/SectionHeading'
import { getMediaCoverage, getOrgInfo } from '../data/api'

export default function NewsEvents() {
  const news = getMediaCoverage()
  const org = getOrgInfo()

  return (
    <>
      <PageHeader title="बातम्या व कार्यक्रम" subtitle="जाणीव फाउंडेशनच्या अलीकडील घडामोडी" />

      <section className="section-container py-16">
        <SectionHeading eyebrow="Latest" title="ताज्या बातम्या" />
        <div className="mt-10 space-y-5">
          {news.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-4 rounded-xl border border-primary-100 bg-white p-4 shadow-md sm:flex-row sm:items-center"
            >
              <img src={item.image} alt={item.title} className="h-32 w-full rounded-lg object-cover object-top sm:w-48" />
              <div>
                <h3 className="font-bold text-primary-900">{item.title}</h3>
                <p className="mt-1 text-xs font-medium text-primary-900/70">{item.source}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary-50/50 py-16">
        <div className="section-container text-center">
          <SectionHeading eyebrow="Stay Connected" title="आगामी कार्यक्रम" center />
          <p className="mx-auto mt-4 max-w-xl text-primary-900/80">
            आगामी शिबिरे, वृक्षारोपण मोहीम आणि सामाजिक उपक्रमांच्या तारखांसाठी आमच्या सोशल मीडिया
            पेजेसला भेट द्या किंवा थेट संपर्क साधा.
          </p>
          <a
            href={`mailto:${org.email}`}
            className="mt-6 inline-block rounded-full bg-gradient-to-r from-primary-700 to-primary-900 px-6 py-3 text-sm font-bold text-white shadow-md transition-all duration-300 hover:from-primary-800 hover:to-primary-950"
          >
            अधिक माहितीसाठी संपर्क साधा
          </a>
        </div>
      </section>
    </>
  )
}
