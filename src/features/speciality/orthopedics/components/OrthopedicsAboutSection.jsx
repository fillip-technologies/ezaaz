import { useTranslation } from 'react-i18next'
import EnquiryForm from '../../common/EnquiryForm'
import SpecialityVideo from '../../common/SpecialityVideo'

export default function OrthopedicsAboutSection() {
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
          
          {/* LEFT SIDE: About Orthopaedics Content */}
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col justify-start">
            
            {/* Section Main Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-extrabold text-slate-900 tracking-tight leading-tight mb-5">
              {isHindi ? (
                <>
                  ऑर्थोपेडिक्स एवं जोड़ देखभाल में{' '}
                  <span className="text-[#ea580c]">नैदानिक उत्कृष्टता</span>
                </>
              ) : (
                <>
                  Pioneering Precision in{' '}
                  <span className="text-[#ea580c]">Orthopaedic Surgery</span>
                </>
              )}
            </h2>

            {/* In-depth Narrative */}
            <div className="space-y-4 text-slate-600 text-sm sm:text-base lg:text-[15.5px] leading-relaxed">
              <p>
                {isHindi
                  ? 'एजाज क्लिनिक में ऑर्थोपेडिक्स एवं जॉइंट केयर विभाग हड्डियों, जोड़ों, लिगामेंट्स और रीढ़ की हड्डी के विकारों का विश्व स्तरीय उपचार प्रदान करता है। हमारे वरिष्ठ ऑर्थोपेडिक सर्जन उन्नत कंप्यूटर-असिस्टेड जॉइंट रिप्लेसमेंट, कीहोल आर्थ्रोस्कोपी और जटिल फ्रैक्चर पुनर्निर्माण में अत्यधिक अनुभवी हैं।'
                  : 'At Ejaz Clinic, our Department of Orthopaedics & Joint Care is committed to restoring pain-free mobility, joint stability, and active living. From degenerative joint diseases to complex fractures and athletic sports injuries, our team utilizes modern surgical methodologies and precision implant technology.'}
              </p>
              <p>
                {isHindi
                  ? 'हम टोटल नी रिप्लेसमेंट (TKR), टोटल हिप रिप्लेसमेंट (THR), स्पोर्ट्स लिगामेंट रिपेयर (ACL/PCL), और स्पाइनल डीकंप्रेशन में विशेषज्ञता रखते हैं। मॉड्यूलर लैमिनार एयर फ्लो ऑपरेशन थिएटर और समर्पित इन-हाउस फिजियोथेरेपी के साथ, हम मरीजों को शीघ्र सामान्य जीवन में लौटने में मदद करते हैं।'
                  : 'Specializing in Total Knee and Hip Replacements, Keyhole Arthroscopic reconstructions, and complex fracture fixation, we implement patient-specific protocols that minimize muscle damage, reduce post-operative pain, and enable assisted walking within 24 hours of surgery.'}
              </p>
            </div>

            {/* Clinical Highlights Video */}
            <SpecialityVideo pageKey="orthopaedics" />

          </div>

          {/* RIGHT SIDE: Shared Reusable Enquiry Form */}
          <div className="order-1 lg:order-2 lg:col-span-5 w-full lg:sticky lg:top-28">
            <EnquiryForm specialtyName={isHindi ? 'ऑर्थोपेडिक्स एवं जोड़ देखभाल' : 'Orthopaedics & Joint Care'} pageName="Orthopaedics & Joint Care" />
          </div>

        </div>
      </div>
    </section>
  )
}
