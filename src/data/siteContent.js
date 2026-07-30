// Core organisation content.
// Kept as a plain data module for the static build. When the Node backend
// arrives, `src/data/api.js` is the only file that needs to change (e.g. to
// fetch this same shape from `/api/site-content`) — components never import
// this file directly.

export const orgInfo = {
  name: 'जाणीव फाउंडेशन',
  tagline: 'रत्नागिरी',
  fullName: 'जाणीव फाउंडेशन, रत्नागिरी',
  shortLine: 'एक पाऊल समाजासाठी... एक वाटचाल परिवर्तनासाठी...',
  phone: '9422003128',
  email: 'janeevfoundationratnagiri@gmail.com',
  address: 'रत्नागिरी, महाराष्ट्र',
  registrations: ['12AA', '80G(5)', 'CSR', 'NITI Aayog', 'GuideStar Registered'],
  founded: 2011,
  yearsActive: '15+',
  social: {
    facebook: '#',
    instagram: '#',
    youtube: '#',
    whatsapp: `https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER}`,
  },
}

export const stats = [
  { label: 'वर्षे सेवा', value: '15+' },
  { label: 'गावे', value: '100+' },
  { label: 'उपक्रम', value: '750+' },
  { label: 'शाळा', value: '150+' },
  { label: 'रकदाते', value: '25,000+' },
  { label: 'स्वयंसेवक', value: '250+' },
  { label: 'लाभार्थी', value: '20,000+' },
]

export const about = {
  heading: 'जाणीव फाउंडेशन बद्दल',
  subheading: 'समाजहित हीच आमची ओळख',
  intro:
    'सन २०११ मध्ये स्थापन झालेली जाणीव फाउंडेशन ही रत्नागिरी जिल्ह्यातील एक नोंदणीकृत सामाजिक संस्था आहे. गेल्या अनेक वर्षांपासून ग्रामीण आणि वंचित समाजघटकांच्या सर्वांगीण विकासासाठी संस्था सातत्याने कार्यरत आहे. शिक्षण, आरोग्य, महिला सक्षमीकरण, पर्यावरण संवर्धन, कौशल्य विकास, रक्तदान, आपत्ती व्यवस्थापन आणि ग्रामीण विकास या विविध क्षेत्रांत लोकसहभागातून परिवर्तन घडविण्याचे कार्य संस्था करते. संस्थेची नोंदणी संबंधित कायद्यांनुसार असून 12AA, 80G, CSR आणि NITI Aayog नोंदणीसारख्या महत्त्वाच्या मान्यता संस्थेकडे आहेत.',
  journeyHeading: 'आमचा प्रवास',
  journey: [
    'प्रत्येक मोठ्या परिवर्तनाची सुरुवात एका छोट्या जाणीवेपासून होते. काही समाजाभिमुख व्यक्तींनी एकत्र येऊन "समाजासाठी काहीतरी वेगळे करायचे" या ध्येयातून जाणीव फाउंडेशनची स्थापना केली.',
    'सुरुवातीला लहान स्वरूपातील सामाजिक उपक्रमांपासून सुरू झालेला हा प्रवास आज अनेक गावांपर्यंत पोहोचला आहे. गेल्या १५ वर्षांत संस्थेने शेकडो सामाजिक उपक्रम राबवून हजारो नागरिकांच्या जीवनात सकारात्मक बदल घडवण्याचा प्रयत्न केला आहे.',
  ],
  vision: {
    heading: 'आमचा दृष्टीकोन (Vision)',
    text: 'समाजातील प्रत्येक व्यक्तीला शिक्षण, आरोग्य, रोजगार, पर्यावरण आणि सन्मानाचे जीवन उपलब्ध करून स्वावलंबी, सशक्त आणि समृद्ध समाजाची निर्मिती करणे.',
  },
  mission: {
    heading: 'आमचे ध्येय (Mission)',
    text: 'ग्रामीण व वंचित समाजघटकांना शिक्षण, आरोग्य, कौशल्य विकास, महिला सक्षमीकरण, पर्यावरण संवर्धन आणि सामाजिक सुरक्षेच्या माध्यमातून सक्षम करून त्यांच्या जीवनात शाश्वत बदल घडवणे.',
  },
}

export const navigation = [
  { label: 'मुखपृष्ठ', path: '/' },
  {
    label: 'आमच्याबदल',
    path: '/about',
  },
  {
    label: 'आमचे कार्य',
    path: '/our-work',
    children: 'work-areas',
  },
  { label: 'गॅलरी', path: '/gallery' },
  { label: 'प्रसार माध्यमे', path: '/media-coverage' },
  { label: 'पुरस्कार', path: '/awards' },
  { label: 'CSR सहकार्य', path: '/csr-partnership' },
  { label: 'स्वयंसेवक बना', path: '/volunteer' },
  { label: 'संपर्क साधा', path: '/contact' },
]
