import PageHeader from '../components/PageHeader'
import WorkAreaCard from '../components/WorkAreaCard'
import { getWorkAreas } from '../data/api'

export default function OurWork() {
  const workAreas = getWorkAreas()

  return (
    <>
      <PageHeader
        title="आमचे कार्यक्षेत्रे"
        subtitle="जाणीव फाउंडेशन विविध सामाजिक क्षेत्रांमध्ये कार्यरत आहे — शिक्षणापासून आपत्ती व्यवस्थापनापर्यंत."
      />
      <section className="section-container py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {workAreas.map((area) => (
            <WorkAreaCard key={area.slug} area={area} />
          ))}
        </div>
      </section>
    </>
  )
}
