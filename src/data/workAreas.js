import educationImg from '../assets/images/education-school-supplies.jpg'
import healthImg from '../assets/images/blood-donation-camp.jpg'
import womenImg from '../assets/images/rural-development-community-meeting.jpg'
import environmentImg from '../assets/images/environment-plantation-official.jpg'
import skillImg from '../assets/images/skill-development-computer-lab.jpg'
import bloodImg from '../assets/images/blood-donation-camp.jpg'
import ruralImg from '../assets/images/rural-development-school-building.jpg'
import disasterImg from '../assets/images/disaster-management-relief.jpg'

// Each work area maps 1:1 to the "आमचे कार्य" dropdown in the approved
// design. `slug` drives the /our-work/:slug route.
export const workAreas = [
  {
    slug: 'education',
    icon: '📚',
    title: 'शिक्षण',
    shortDesc: 'गुणवत्तापूर्ण शिक्षणासाठी आमची वचनबद्धता',
    fullDesc:
      'गुणवत्तापूर्ण शिक्षण, शैक्षणिक साहित्य वाटप, करिअर मार्गदर्शन, डिजिटल शिक्षण आणि विद्यार्थ्यांच्या सर्वांगीण विकासासाठी विविध उपक्रम.',
    color: 'bg-blue-600',
    image: educationImg,
  },
  {
    slug: 'health-care',
    icon: '❤️',
    title: 'आरोग्य सेवा',
    shortDesc: 'आरोग्य शिबिरे आणि वैद्यकीय मदत',
    fullDesc:
      'मोफत आरोग्य तपासणी, रक्तदान शिबिरे, आरोग्य जनजागृती, वैद्यकीय मदत आणि प्रतिबंधात्मक आरोग्य मोहिमा.',
    color: 'bg-primary-600',
    image: healthImg,
  },
  {
    slug: 'women-empowerment',
    icon: '👩',
    title: 'महिला सक्षमीकरण',
    shortDesc: 'महिलांच्या आरोग्य, पोषण आणि स्वावलंबनासाठी उपक्रम',
    fullDesc:
      'स्वयंरोजगार प्रशिक्षण, आरोग्य व पोषण मार्गदर्शन, बचत गट बळकटीकरण आणि कौशल्य विकास.',
    color: 'bg-pink-600',
    image: womenImg,
  },
  {
    slug: 'environment',
    icon: '🌱',
    title: 'पर्यावरण',
    shortDesc: 'वृक्षारोपण आणि पर्यावरण संवर्धन उपक्रम',
    fullDesc:
      'वृक्षारोपण, जलसंवर्धन, प्लास्टिकमुक्त अभियान, स्वच्छता मोहिमा आणि पर्यावरण संवर्धनासाठी जनजागृती.',
    color: 'bg-accent-600',
    image: environmentImg,
  },
  {
    slug: 'skill-development',
    icon: '🛠',
    title: 'कौशल्य विकास',
    shortDesc: 'कौशल्य प्रशिक्षणातून स्वावलंबनाचा मार्ग',
    fullDesc:
      'संगणक प्रशिक्षण, व्यावसायिक कौशल्ये, उद्योजकता विकास आणि रोजगाराभिमुख प्रशिक्षण.',
    color: 'bg-purple-600',
    image: skillImg,
  },
  {
    slug: 'blood-donation',
    icon: '🩸',
    title: 'रक्तदान सेवा',
    shortDesc: 'रुग्णांना जीवनदायी मदत',
    fullDesc:
      'रक्तदाते नोंदणी, तातडीची रक्त उपलब्धता, रक्तदान शिबिरे आणि रुग्णांना जीवनदायी मदत.',
    color: 'bg-red-600',
    image: bloodImg,
  },
  {
    slug: 'rural-development',
    icon: '🌾',
    title: 'ग्रामीण विकास',
    shortDesc: 'गावांचा सर्वांगीण विकास',
    fullDesc:
      'ग्रामस्वच्छता, पाणी, शिक्षण, आरोग्य आणि मूलभूत सुविधा उपलब्ध करून गावांचा सर्वांगीण विकास.',
    color: 'bg-yellow-600',
    image: ruralImg,
  },
  {
    slug: 'disaster-management',
    icon: '🚨',
    title: 'आपत्ती व्यवस्थापन',
    shortDesc: 'तातडीची मदत आणि पुनर्वसन कार्य',
    fullDesc:
      'पूर, वादळ, आग यांसारख्या आपत्तींमध्ये तातडीची मदत, अन्नधान्य, औषधे आणि पुनर्वसन कार्य.',
    color: 'bg-slate-700',
    image: disasterImg,
  },
]

export const getWorkAreaBySlug = (slug) =>
  workAreas.find((area) => area.slug === slug)
