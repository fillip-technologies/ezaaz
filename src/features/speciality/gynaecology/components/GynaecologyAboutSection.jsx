import { useTranslation } from 'react-i18next'
import EnquiryForm from '../../common/EnquiryForm'
import SpecialityVideo from '../../common/SpecialityVideo'

export default function GynaecologyAboutSection() {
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
          
          {/* LEFT SIDE: About Gynaecology & Obstetrics Narrative */}
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col justify-start">
            
            {/* Section Main Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-extrabold text-slate-900 tracking-tight leading-tight mb-5">
              {isHindi ? (
                <>
                  स्त्री एवं प्रसूति रोग में{' '}
                  <span className="text-[#ea580c]">नैदानिक उत्कृष्टता</span>
                </>
              ) : (
                <>
                  Pioneering Care in{' '}
                  <span className="text-[#ea580c]">Gynaecology & Obstetrics</span>
                </>
              )}
            </h2>

            {/* In-depth Narrative */}
            <div className="space-y-4 text-slate-600 text-sm sm:text-base lg:text-[15.5px] leading-relaxed">
              <p>
                {isHindi
                  ? 'एजाज क्लिनिक में स्त्री एवं प्रसूति रोग विभाग किशोरावस्था से लेकर मातृत्व और रजोनिवृत्ति तक महिलाओं के जीवन के हर चरण में संवेदनशील, गरिमापूर्ण और उच्च गुणवत्ता वाली स्वास्थ्य सेवा प्रदान करने के लिए समर्पित है। हमारी वरिष्ठ महिला स्त्री रोग विशेषज्ञ चिकित्सकों की टीम हर मरीज को व्यक्तिगत ध्यान और सुरक्षित चिकित्सा वातावरण प्रदान करती है।'
                  : 'At Ejaz Clinic, the Department of Gynaecology & Obstetrics provides compassionate, dignified, and world-class healthcare across all phases of a woman’s life—from adolescence through safe motherhood to healthy menopause. Our accredited female gynaecologists and obstetricians bring deep clinical experience and compassionate understanding to every consultation.'}
              </p>
              <p>
                {isHindi
                  ? 'आधुनिक लेबर डिलीवरी रूम, समर्पित सिजेरियन ऑपरेशन थिएटर, हाई-डेफिनिशन 4D फीटल अल्ट्रासाउंड और उन्नत लैप्रोस्कोपिक सर्जिकल सुइट्स के साथ हम जटिल से जटिल मातृत्व और स्त्री रोग विकारों का सुरक्षित समाधान करते हैं। यहाँ माँ और बच्चे दोनों की पूर्ण सुरक्षा और स्वास्थ्य हमारी सर्वोच्च प्राथमिकता है।'
                  : 'Outfitted with modern labor delivery suites, dedicated LSCS (caesarean) operating facilities, high-definition 4D fetal ultrasound, and advanced laparoscopic towers, we manage high-risk pregnancies as well as complex gynaecological disorders with minimal pain, minimal hospital stay, and uncompromising patient privacy.'}
              </p>
            </div>

            {/* Clinical Highlights Video */}
            <SpecialityVideo pageKey="gynaecology" />

          </div>

          {/* RIGHT SIDE: Shared Reusable Enquiry Form */}
          <div className="order-1 lg:order-2 lg:col-span-5 w-full lg:sticky lg:top-28">
            <EnquiryForm specialtyName={isHindi ? 'स्त्री एवं प्रसूति रोग' : 'Gynaecology & Obstetrics'} pageName="Gynaecology & Obstetrics" />
          </div>

        </div>
      </div>
    </section>
  )
}
