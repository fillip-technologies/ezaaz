import SpecialtyHero from '../common/SpecialtyHero'
import RoboticAboutSection from './components/RoboticAboutSection'
import RoboticTypesSection from './components/RoboticTypesSection'
import SpecialtyHighlightsSection from '../common/SpecialtyHighlightsSection'
import SpecialtyEquipmentSection from '../common/SpecialtyEquipmentSection'
import TestimonialsSection from '../../home/components/TestimonialsSection'

export default function RoboticSurgeryView() {
  const roboticHighlights = [
    {
      num: '01',
      textEn: 'Led by Internationally Trained Surgical Specialists With Deep Mastery in Advanced Robotic & Minimally Invasive Interventions',
      textHi: 'रोबोटिक और न्यूनतम इनवेसिव सर्जरी में अंतरराष्ट्रीय स्तर पर प्रशिक्षित विशेषज्ञ सर्जनों का वरिष्ठ नेतृत्व'
    },
    {
      num: '02',
      textEn: '3D Stereoscopic High-Magnification Providing Unprecedented 10x–15x Depth Perception of Critical Neurovascular Bundles',
      textHi: 'महत्वपूर्ण नसों और रक्त वाहिकाओं की सुरक्षा के लिए 10x–15x त्रि-आयामी आवर्धन वाला क्रिस्टल-क्लियर 3D विज़न'
    },
    {
      num: '03',
      textEn: 'EndoWrist Micro-Instruments With 7 Degrees of Freedom Delivering 360° Rotational Dexterity Exceeding Human Hand Range',
      textHi: 'मानव हाथ की सीमा से परे 360° घूमने वाले और 7 डिग्री ऑफ फ्रीडम वाले सूक्ष्म एंडो-रिस्ट सर्जिकल उपकरण'
    },
    {
      num: '04',
      textEn: 'Computer-Aided Tremor Suppression & Motion Scaling Ensuring Micron-Level Operative Precision in Confined Anatomical Spaces',
      textHi: 'हाथ के कंपनों को पूरी तरह समाप्त कर तंग आंतरिक अंगों में माइक्रोन-स्तरीय सटीकता सुनिश्चित करने वाली तकनीक'
    },
    {
      num: '05',
      textEn: 'Substantially Reduced Blood Loss, Minimal Reliance on Pain Medications, and Near-Zero Risk of Surgical Site Infection',
      textHi: 'अत्यंत कम रक्तस्राव, नगण्य घाव संक्रमण जोखिम और दर्द निवारक दवाओं की न्यूनतम आवश्यकता'
    },
    {
      num: '06',
      textEn: 'Accelerated Clinical Pathways Enabling Comfortable Walking Within 12 Hours and Rapid Hospital Discharge in 24–48 Hours',
      textHi: 'मरीजों को सर्जरी के 12 घंटे में चलाने और 24 से 48 घंटे में सुरक्षित घर लौटने में सक्षम बनाने वाला त्वरित रिकवरी मार्ग'
    }
  ]

  return (
    <div className="w-full bg-slate-950 text-white min-h-screen">
      {/* Hero Banner Section */}
      <SpecialtyHero
        pageKey="roboticSurgery"
        titlePrefixEn="Robotic"
        titleHighlightEn="Surgery"
        titlePrefixHi="रोबोटिक"
        titleHighlightHi="सर्जरी"
        altTextEn="Advanced Robotic-Assisted Surgery at Ejaz Hospital"
        altTextHi="एजाज अस्पताल में उन्नत रोबोटिक सर्जरी"
      />

      {/* About Section with Left Narrative & Right Shared Enquiry Form */}
      <RoboticAboutSection />

      {/* Specialized Types of Robotic Surgeries */}
      <RoboticTypesSection />

      {/* Robotic Care Highlights (S-Curve Notched Cards) */}
      <SpecialtyHighlightsSection
        titlePrefixEn="Robotic Care"
        titleHighlightEn="Highlights"
        titlePrefixHi="रोबोटिक केयर"
        titleHighlightHi="हाइलाइट्स"
        highlights={roboticHighlights}
      />

      {/* Advanced Technology & Equipment We Use */}
      <SpecialtyEquipmentSection pageKey="roboticSurgery" />

      {/* Real Patient Recovery Stories & Testimonials */}
      <TestimonialsSection pageKey="roboticSurgery" />
    </div>
  )
}
