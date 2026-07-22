import educationTree from '../assets/images/education-tree-plantation.jpg'
import riverRestoration from '../assets/images/environment-river-restoration.jpg'
import bloodDonation from '../assets/images/blood-donation-camp.jpg'
import plantationOfficial from '../assets/images/environment-plantation-official.jpg'
import disasterRelief from '../assets/images/disaster-management-relief.jpg'
import streetPlantation from '../assets/images/environment-street-plantation.jpg'
import waterWork from '../assets/images/rural-development-water-work.jpg'
import safetyDrill from '../assets/images/disaster-management-safety-drill.jpg'
import materialDistribution from '../assets/images/education-material-distribution.jpg'
import communityOutreach from '../assets/images/community-outreach.jpg'
import computerLab from '../assets/images/skill-development-computer-lab.jpg'
import schoolSupplies from '../assets/images/education-school-supplies.jpg'
import schoolGarden from '../assets/images/education-school-garden.jpg'
import schoolBuilding from '../assets/images/rural-development-school-building.jpg'
import plantationStudents from '../assets/images/education-plantation-students.jpg'
import divyangChildren from '../assets/images/social-initiative-divyang-children.jpg'
import fundraiserEvent from '../assets/images/gallery-fundraiser-event.jpg'
import communityMeeting from '../assets/images/rural-development-community-meeting.jpg'
import teamPhoto from '../assets/images/team-photo.jpg'

// Short label + image pairs used across the Home preview strip and the
// full Gallery page, per the client's request to show past work with
// short captions.
export const galleryItems = [
  { image: educationTree, label: 'वृक्षारोपण उपक्रम', category: 'पर्यावरण' },
  { image: bloodDonation, label: 'रक्तदान शिबिर', category: 'रक्तदान' },
  { image: disasterRelief, label: 'पूरग्रस्त भागात मदतकार्य', category: 'आपत्ती व्यवस्थापन' },
  { image: computerLab, label: 'डिजिटल शिक्षण केंद्र', category: 'कौशल्य विकास' },
  { image: schoolSupplies, label: 'शालेय साहित्य वाटप', category: 'शिक्षण' },
  { image: waterWork, label: 'जलसंवर्धन कार्य', category: 'ग्रामीण विकास' },
  { image: plantationOfficial, label: 'वृक्षारोपण मोहीम', category: 'पर्यावरण' },
  { image: safetyDrill, label: 'आपत्ती सुरक्षा प्रशिक्षण', category: 'आपत्ती व्यवस्थापन' },
  { image: materialDistribution, label: 'शैक्षणिक साहित्य मदत', category: 'शिक्षण' },
  { image: riverRestoration, label: 'नदी पुनरुज्जीवन', category: 'पर्यावरण' },
  { image: streetPlantation, label: 'रस्ता वृक्षारोपण', category: 'पर्यावरण' },
  { image: schoolGarden, label: 'शालेय बाग उपक्रम', category: 'शिक्षण' },
  { image: schoolBuilding, label: 'शाळा विकास कार्य', category: 'ग्रामीण विकास' },
  { image: plantationStudents, label: 'विद्यार्थी वृक्षारोपण', category: 'शिक्षण' },
  { image: divyangChildren, label: 'दिव्यांग मुलांसाठी उपक्रम', category: 'सामाजिक उपक्रम' },
  { image: fundraiserEvent, label: 'निधी संकलन कार्यक्रम', category: 'सामाजिक उपक्रम' },
  { image: communityMeeting, label: 'ग्रामसभा व जनजागृती', category: 'ग्रामीण विकास' },
  { image: communityOutreach, label: 'सामाजिक उपक्रम', category: 'सामाजिक उपक्रम' },
  { image: teamPhoto, label: 'आमची टीम', category: 'संस्था' },
]

export const galleryCategories = [
  'सर्व',
  ...Array.from(new Set(galleryItems.map((item) => item.category))),
]
