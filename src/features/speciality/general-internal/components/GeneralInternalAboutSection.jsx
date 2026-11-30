import { useTranslation } from 'react-i18next'
import EnquiryForm from '../../common/EnquiryForm'
import SpecialityVideo from '../../common/SpecialityVideo'

export default function GeneralInternalAboutSection() {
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
          
          {/* LEFT SIDE: About General Internal Medicine Narrative */}
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col justify-start">
            
            {/* Section Main Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-extrabold text-slate-900 tracking-tight leading-tight mb-5">
              {isHindi ? (
                <>
                  जनरल इंटरनल मेडिसिन में{' '}
                  <span className="text-[#ea580c]">नैदानिक उत्कृष्टता</span>
                </>
              ) : (
                <>
                  Comprehensive Excellence in{' '}
                  <span className="text-[#ea580c]">General Internal Medicine</span>
                </>
              )}
            </h2>

            {/* In-depth Narrative */}
            <div className="space-y-4 text-slate-600 text-sm sm:text-base lg:text-[15.5px] leading-relaxed">
              <p>
                {isHindi
                  ? 'एजाज क्लिनिक में जनरल इंटरनल मेडिसिन विभाग वयस्कों के संपूर्ण स्वास्थ्य का प्राथमिक संरक्षक है। हमारे वरिष्ठ कंसल्टेंट फिजिशियंस जटिल, अज्ञात और लंबे समय से चले आ रहे बहु-अंग विकारों के सटीक निदान और समग्र उपचार में विशेषज्ञता रखते हैं। हम रोग के मूल कारणों का पता लगाकर व्यक्तिगत चिकित्सा योजना तैयार करते हैं।'
                  : 'At Ejaz Clinic, the Department of General Internal Medicine serves as the primary pillar for comprehensive adult healthcare. Our experienced consultant physicians excel in diagnosing and managing complex, multi-system illnesses, undifferentiated fevers, and chronic metabolic ailments. We focus on identifying root causes to deliver personalized, long-term health stabilization.'}
              </p>
              <p>
                {isHindi
                  ? 'अत्याधुनिक इन-हाउस डायग्नोस्टिक लैब, डिजिटल ईसीजी, बायोमार्कर टेस्टिंग और 24/7 आईसीयू सपोर्ट के साथ, हम तीव्र संक्रामक बीमारियों से लेकर दीर्घकालिक जीवनशैली संबंधी रोगों (डायबिटीज, बीपी, थायरॉयड) तक सभी का सुरक्षित और सटीक समाधान सुनिश्चित करते हैं। हमारा उद्देश्य मरीज को दवाइयों के अनावश्यक बोझ से बचाकर स्वस्थ जीवन प्रदान करना है।'
                  : 'Supported by advanced in-house diagnostic laboratory analyzers, digital point-of-care diagnostics, and round-the-clock intensive care backup, we seamlessly handle acute infections as well as long-standing metabolic disorders. Our multidisciplinary focus prevents organ complications and empowers patients with preventive wellness.'}
              </p>
            </div>

            {/* Clinical Highlights Video */}
            <SpecialityVideo pageKey="generalInternal" />

          </div>

          {/* RIGHT SIDE: Shared Reusable Enquiry Form */}
          <div className="order-1 lg:order-2 lg:col-span-5 w-full lg:sticky lg:top-28">
            <EnquiryForm specialtyName={isHindi ? 'जनरल इंटरनल मेडिसिन' : 'General Internal Medicine'} pageName="General Internal Medicine" />
          </div>

        </div>
      </div>
    </section>
  )
}
