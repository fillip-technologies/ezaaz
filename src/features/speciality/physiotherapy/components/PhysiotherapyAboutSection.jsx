import { useTranslation } from 'react-i18next'
import EnquiryForm from '../../common/EnquiryForm'
import SpecialityVideo from '../../common/SpecialityVideo'

export default function PhysiotherapyAboutSection() {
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
          
          {/* LEFT SIDE: About Physiotherapy Content */}
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col justify-start">
            
            {/* Section Main Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-extrabold text-slate-900 tracking-tight leading-tight mb-5">
              {isHindi ? (
                <>
                  फिजियोथेरेपी एवं पुनर्वास में{' '}
                  <span className="text-[#ea580c]">नैदानिक उत्कृष्टता</span>
                </>
              ) : (
                <>
                  Pioneering Precision in{' '}
                  <span className="text-[#ea580c]">Physiotherapy & Rehab</span>
                </>
              )}
            </h2>

            {/* In-depth Narrative */}
            <div className="space-y-4 text-slate-600 text-sm sm:text-base lg:text-[15.5px] leading-relaxed">
              <p>
                {isHindi
                  ? 'एजाज क्लिनिक में फिजियोथेरेपी एवं पुनर्वास विभाग मरीजों को दर्द-मुक्त जीवन, शारीरिक मजबूती और पूर्ण गतिशीलता वापस दिलाने के लिए प्रतिबद्ध है। आधुनिक बायोमेकेनिकल उपकरणों और अनुभवी फिजियोथेरेपिस्ट्स की देखरेख में हम व्यक्तिगत उपचार योजनाएं तैयार करते हैं।'
                  : 'At Ejaz Clinic, the Department of Physiotherapy & Rehabilitation is dedicated to restoring functional mobility, physical independence, and pain-free movement. Our clinical physiotherapists blend evidence-based manual therapy, targeted therapeutic exercise, and advanced electrotherapy modalities.'}
              </p>
              <p>
                {isHindi
                  ? 'चाहे घुटने या कूल्हे का प्रत्यारोपण हो, रीढ़ की हड्डी की समस्या (स्लिप डिस्क, साइटिका), फ्रोजन शोल्डर, खेलकूद की चोटें, या स्ट्रोक के बाद का पुनर्वास—हमारी टीम प्रत्येक मरीज के साथ मिलकर कार्य करती है। हमारा उद्देश्य बिना दवाओं के प्राकृतिक रूप से शरीर की कार्यक्षमता को पुनः सक्रिय करना है।'
                  : 'From post-operative joint mobilization and spine decompression to neurological rehabilitation (stroke, Parkinson’s) and sports conditioning, every protocol is customized to each patient’s anatomical needs. We ensure safe, gradual, and sustainable recovery for patients of all ages.'}
              </p>
            </div>

            {/* Clinical Highlights Video */}
            <SpecialityVideo pageKey="physiotherapy" />

          </div>

          {/* RIGHT SIDE: Shared Reusable Enquiry Form */}
          <div className="order-1 lg:order-2 lg:col-span-5 w-full lg:sticky lg:top-28">
            <EnquiryForm specialtyName={isHindi ? 'फिजियोथेरेपी एवं पुनर्वास' : 'Physiotherapy & Rehabilitation'} pageName="Physiotherapy & Rehabilitation" />
          </div>

        </div>
      </div>
    </section>
  )
}
