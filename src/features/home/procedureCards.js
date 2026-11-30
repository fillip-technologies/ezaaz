// Home page "Advanced Surgical Procedures" section: the built-in cards, shown until the admin saves their
// own (Settings → Home procedures). `preset` names the built-in image a card uses when no image is uploaded;
// keep the ids in sync with PROCEDURE_PRESETS in the server's site.model.js.
import laparoscopicSurgeryImg from '../../assets/DSC00771.JPG'
import roboticSurgeryImg from '../../assets/robotic-surgery.JPG'
import generalSurgeryImg from '../../assets/home/top-prcodecures/general-surgery.jpg'
import orthopedicSurgeryImg from '../../assets/Orthopaedic-images/DSC00038.JPG'
import gynaecologyImg from '../../assets/speciality/gyanelogy-hero.png'

export const PROCEDURE_PRESET_IMAGES = {
  laparoscopic: { label: 'Laparoscopic surgery', image: laparoscopicSurgeryImg },
  robotic: { label: 'Robotic surgery', image: roboticSurgeryImg },
  'general-surgery': { label: 'General surgery', image: generalSurgeryImg },
  orthopedic: { label: 'Orthopaedic surgery', image: orthopedicSurgeryImg },
  gynaecology: { label: 'Gynaecology', image: gynaecologyImg },
}

export const presetImage = (preset) => PROCEDURE_PRESET_IMAGES[preset]?.image || ''

export const BUILT_IN_PROCEDURES = [
  {
    preset: 'laparoscopic',
    title: { en: 'Laparoscopic Surgery', hi: 'लैप्रोस्कोपिक सर्जरी' },
    subtitle: { en: 'Minimally Invasive Precision Procedures', hi: 'न्यूनतम चीरा एवं त्वरित रिकवरी' },
    description: {
      en: 'Advanced keyhole surgeries with HD camera guidance, minimal blood loss, minimal scarring, and rapid recovery.',
      hi: 'एचडी कैमरा तकनीक एवं न्यूनतम चीरे द्वारा सटीक सर्जरी, जिससे कम दर्द और अतिशीघ्र अस्पताल से छुट्टी मिलती है।',
    },
    href: '/speciality/laparoscopic',
  },
  {
    preset: 'robotic',
    title: { en: 'Robotic Surgery', hi: 'रोबोटिक सर्जरी' },
    subtitle: { en: 'Next-Gen Surgical Robotics & Accuracy', hi: 'अत्याधुनिक रोबोटिक तकनीक एवं सटीकता' },
    description: {
      en: 'Sub-millimeter surgical precision with 3D high-magnification visualization for complex, delicate interventions.',
      hi: 'जटिल और संवेदनशील ऑपरेशनों में 3D विज़ुअलाइज़ेशन और मिलीमीटर स्तर के नियंत्रण के साथ रोबोटिक सटीकता।',
    },
    href: '/speciality/robotic-surgery',
  },
  {
    preset: 'general-surgery',
    title: { en: 'General Surgery', hi: 'जनरल सर्जरी' },
    subtitle: { en: 'Comprehensive Operative Care', hi: 'व्यापक एवं सुरक्षित ऑपरेशनल देखभाल' },
    description: {
      en: 'Expert operative management for hernia, gallstones, appendicitis, and acute abdominal conditions.',
      hi: 'हर्निया, पित्त की थैली की पथरी, अपेंडिक्स और पेट की गंभीर बीमारियों का अनुभवी सर्जनों द्वारा सुरक्षित उपचार।',
    },
    href: '/speciality/general-surgery',
  },
  {
    preset: 'orthopedic',
    title: { en: 'Orthopedic Surgery', hi: 'ऑर्थोपेडिक सर्जरी' },
    subtitle: { en: 'Joint Replacement & Bone Reconstruction', hi: 'जोड़ प्रत्यारोपण एवं अस्थि पुनर्निर्माण' },
    description: {
      en: 'Advanced knee and hip replacements, arthroscopic sports injury treatments, and complex fracture repairs.',
      hi: 'घुटना एवं कूल्हा प्रत्यारोपण, आर्थ्रोस्कोपिक लिगामेंट सर्जरी और जटिल हड्डी फ्रैक्चर का अत्याधुनिक पुनर्निर्माण।',
    },
    href: '/speciality/orthopaedics',
  },
  {
    preset: 'gynaecology',
    title: { en: 'Gynaecology', hi: 'स्त्री रोग' },
    subtitle: { en: "Women's Health & Gynaecological Surgery", hi: 'महिला स्वास्थ्य एवं स्त्री रोग सर्जरी' },
    description: {
      en: 'Expert care for fibroids, ovarian cysts, hysterectomy, high-risk pregnancy, and laparoscopic gynaecological procedures.',
      hi: 'फाइब्रॉइड, ओवेरियन सिस्ट, हिस्टेरेक्टॉमी, उच्च जोखिम गर्भावस्था और लैप्रोस्कोपिक स्त्री रोग सर्जरी का विशेषज्ञ उपचार।',
    },
    href: '/speciality/gynaecology',
  },
]
