import { useTranslation } from 'react-i18next'
import EnquiryForm from '../../common/EnquiryForm'
import SpecialityVideo from '../../common/SpecialityVideo'

export default function AnaesthesiaAboutSection() {
  const { i18n } = useTranslation()
  const isHindi = i18n.language === 'hi'


  return (
    <section className="relative w-full bg-[#f8f9fc] py-16 sm:py-20 lg:py-24 border-b border-slate-200/80">
      {/* Background Subtle Dot Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#003a70 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* LEFT SIDE: About Anaesthesia & Critical Care Content */}
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col justify-start">
            
            {/* Section Main Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-extrabold text-slate-900 tracking-tight leading-tight mb-5">
              {isHindi ? (
                <>
                  एनेस्थीसिया एवं क्रिटिकल केयर में{' '}
                  <span className="text-[#ea580c]">नैदानिक उत्कृष्टता</span>
                </>
              ) : (
                <>
                  Pioneering Precision in{' '}
                  <span className="text-[#ea580c]">Anaesthesia & Critical Care</span>
                </>
              )}
            </h2>

            {/* In-depth Narrative */}
            <div className="space-y-4 text-slate-600 text-sm sm:text-base lg:text-[15.5px] leading-relaxed">
              <p>
                {isHindi
                  ? 'एजाज क्लिनिक में एनेस्थीसिया एवं क्रिटिकल केयर विभाग प्रत्येक सर्जिकल प्रक्रिया की सुरक्षा, आराम और सफलता का मुख्य संरक्षक है। हमारे वरिष्ठ एनेस्थीसियोलॉजिस्ट और क्रिटिकल केयर विशेषज्ञ ऑपरेशन से पहले, ऑपरेशन के दौरान और उसके बाद मरीज के जीवन की निरंतर सुरक्षा सुनिश्चित करते हैं।'
                  : 'At Ejaz Clinic, the Department of Anaesthesia & Critical Care stands at the core of surgical safety, pain management, and acute life support. Our experienced team of anaesthesiologists and critical care physicians provides vigilant, personalized care throughout the perioperative journey.'}
              </p>
              <p>
                {isHindi
                  ? 'अत्याधुनिक एनेस्थीसिया वर्कस्टेशन, डिजिटल वेंटिलेटर्स और अल्ट्रासाउंड-गाइडेड रीजनल नर्व ब्लॉक तकनीकों के साथ, हम सुनिश्चित करते हैं कि मरीज को किसी भी प्रकार के दर्द का अहसास न हो और वे सुरक्षित रूप से होश में आएं। हमारा समर्पित आईसीयू जटिल मामलों में 24/7 उच्च-स्तरीय निगरानी प्रदान करता है।'
                  : 'Equipped with computerized anaesthesia delivery systems, advanced vaporizers, multi-gas analyzers, and ultrasound-guided regional nerve block protocols, we deliver zero-pain surgical interventions. Coupled with a 24/7 dedicated intensive care unit (ICU), patient comfort and absolute hemodynamic stability are permanently prioritized.'}
              </p>
            </div>

            {/* Clinical Highlights Video */}
            <SpecialityVideo pageKey="anaesthesia" />

          </div>

          {/* RIGHT SIDE: Shared Reusable Enquiry Form */}
          <div className="order-1 lg:order-2 lg:col-span-5 w-full lg:sticky lg:top-28">
            <EnquiryForm specialtyName={isHindi ? 'एनेस्थीसिया एवं क्रिटिकल केयर' : 'Anaesthesia & Critical Care'} pageName="Anaesthesia & Critical Care" />
          </div>

        </div>
      </div>
    </section>
  )
}
