import { useTranslation } from 'react-i18next'
import EnquiryForm from '../../common/EnquiryForm'
import SpecialityVideo from '../../common/SpecialityVideo'

export default function GeneralSurgeryAboutSection() {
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
          
          {/* LEFT SIDE: About General Surgery Content */}
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col justify-start">
            
            {/* Section Main Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-extrabold text-slate-900 tracking-tight leading-tight mb-5">
              {isHindi ? (
                <>
                  सामान्य सर्जरी में{' '}
                  <span className="text-[#ea580c]">नैदानिक उत्कृष्टता</span>
                </>
              ) : (
                <>
                  Pioneering Precision in{' '}
                  <span className="text-[#ea580c]">General Surgery</span>
                </>
              )}
            </h2>

            {/* In-depth Narrative */}
            <div className="space-y-4 text-slate-600 text-sm sm:text-base lg:text-[15.5px] leading-relaxed">
              <p>
                {isHindi
                  ? 'एजाज क्लिनिक में सामान्य सर्जरी विभाग आधुनिक सर्जिकल विज्ञान की आधारशिला है। हमारे प्रतिष्ठित वरिष्ठ सर्जनों के नेतृत्व में, हम उदर (पेट), पाचन तंत्र, थायरॉयड, स्तन, कोमल ऊतकों और एनोरेक्टल विकारों का व्यापक व सुरक्षित समाधान प्रदान करते हैं।'
                  : 'At Ejaz Clinic, the Department of General Surgery delivers comprehensive, patient-centered operative care spanning abdominal, gastrointestinal, soft tissue, endocrine, and anorectal conditions. Guided by senior surgical leadership, every procedure is executed with meticulous anatomical precision.'}
              </p>
              <p>
                {isHindi
                  ? 'चाहे पित्ताशय की पथरी हो, तीव्र अपेंडिसाइटिस, आंतों की रुकावट, या बवासीर व फिस्टुला की समस्या—हमारी टीम ओपन एवं मिनिमली इनवेसिव लेजर दोनों विधियों में निपुण है। 24/7 सुसज्जित क्रिटिकल केयर और अनुभवी नर्सिंग टीम के साथ, हम न्यूनतम दर्द और त्वरित स्वस्थता सुनिश्चित करते हैं।'
                  : 'From routine elective excisions to complex abdominal interventions and advanced laser proctology, our multidisciplinary surgical team ensures minimal surgical trauma, minimal blood loss, and accelerated return to everyday activities.'}
              </p>
            </div>

            {/* Clinical Highlights Video */}
            <SpecialityVideo pageKey="generalSurgery" />

          </div>

          {/* RIGHT SIDE: Shared Reusable Enquiry Form */}
          <div className="order-1 lg:order-2 lg:col-span-5 w-full lg:sticky lg:top-28">
            <EnquiryForm specialtyName={isHindi ? 'सामान्य सर्जरी' : 'General Surgery'} pageName="General Surgery" />
          </div>

        </div>
      </div>
    </section>
  )
}
