import educationImg from '../assets/images/education-school-supplies.jpg'
import healthImg from '../assets/images/blood-donation-camp.jpg'
import womenImg from '../assets/images/rural-development-community-meeting.jpg'
import skillImg from '../assets/images/skill-development-computer-lab.jpg'
import environmentImg from '../assets/images/environment-plantation-official.jpg'
import culturalSportsImg from '../assets/images/gallery-fundraiser-event.jpg'

// Six curated categories shown in the "आमचे कार्यक्षेत्रे" section (Home +
// /our-work) and the nav dropdown. `slug` drives the /our-work/:slug route.
export const workAreas = [
  {
    slug: 'education',
    title: 'शिक्षण',
    shortDesc: 'गुणवत्तापूर्ण शिक्षणासाठी आमची वचनबद्धता',
    fullDesc:
      'गुणवत्तापूर्ण शिक्षण, शैक्षणिक साहित्य वाटप, करिअर मार्गदर्शन, डिजिटल शिक्षण आणि विद्यार्थ्यांच्या सर्वांगीण विकासासाठी विविध उपक्रम.',
    color: 'bg-blue-600',
    image: educationImg,
  },
  {
    slug: 'health-care',
    title: 'आरोग्य सेवा',
    shortDesc: 'आरोग्य शिबिरे आणि वैद्यकीय मदत',
    fullDesc:
      'मोफत आरोग्य तपासणी, रक्तदान शिबिरे, आरोग्य जनजागृती, वैद्यकीय मदत आणि प्रतिबंधात्मक आरोग्य मोहिमा.',
    color: 'bg-primary-600',
    image: healthImg,
  },
  {
    slug: 'women-health-nutrition',
    title: 'महिला आरोग्य व पोषण',
    shortDesc: 'महिलांच्या आरोग्य, पोषण आणि स्वावलंबनासाठी उपक्रम',
    fullDesc:
      'महिलांसाठी आरोग्य तपासणी, पोषण मार्गदर्शन, स्वयंरोजगार प्रशिक्षण आणि बचत गट बळकटीकरणाच्या माध्यमातून सक्षमीकरण.',
    color: 'bg-pink-600',
    image: womenImg,
  },
  {
    slug: 'skill-development',
    title: 'कौशल्य विकास',
    shortDesc: 'कौशल्य प्रशिक्षणातून स्वावलंबनाचा मार्ग',
    fullDesc:
      'संगणक प्रशिक्षण, व्यावसायिक कौशल्ये, उद्योजकता विकास आणि रोजगाराभिमुख प्रशिक्षण.',
    color: 'bg-purple-600',
    image: skillImg,
  },
  {
    slug: 'environment',
    title: 'पर्यावरण',
    shortDesc: 'वृक्षारोपण आणि पर्यावरण संवर्धन उपक्रम',
    fullDesc:
      'वृक्षारोपण, जलसंवर्धन, प्लास्टिकमुक्त अभियान, स्वच्छता मोहिमा आणि पर्यावरण संवर्धनासाठी जनजागृती.',
    color: 'bg-accent-600',
    image: environmentImg,
  },
  {
    slug: 'cultural-sports',
    title: 'सांस्कृतिक व क्रीडा',
    shortDesc: 'सांस्कृतिक कार्यक्रम आणि क्रीडा उपक्रम',
    fullDesc:
      'सांस्कृतिक कार्यक्रम, कला व गायन स्पर्धा, क्रीडा स्पर्धांचे आयोजन आणि विद्यार्थ्यांच्या सर्वांगीण व्यक्तिमत्व विकासासाठी उपक्रम.',
    color: 'bg-gold-600',
    image: culturalSportsImg,
  },
]

export const getWorkAreaBySlug = (slug) =>
  workAreas.find((area) => area.slug === slug)
