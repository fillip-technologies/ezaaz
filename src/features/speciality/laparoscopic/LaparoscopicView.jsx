import LaparoscopicHero from './components/LaparoscopicHero'
import LaparoscopicAboutSection from './components/LaparoscopicAboutSection'
import LaparoscopicTypesSection from './components/LaparoscopicTypesSection'
import LaparoscopicHighlightsSection from './components/LaparoscopicHighlightsSection'
import SpecialtyEquipmentSection from '../common/SpecialtyEquipmentSection'
import TestimonialsSection from '../../home/components/TestimonialsSection'

export default function LaparoscopicView() {
  return (
    <div className="w-full bg-slate-950 text-white min-h-screen">
      {/* Hero Section */}
      <LaparoscopicHero />

      {/* About Laparoscopic Surgery & Right Enquiry Form Section */}
      <LaparoscopicAboutSection />

      {/* Types of Laparoscopic Surgery Section */}
      <LaparoscopicTypesSection />

      {/* Laparoscopic Care Highlights Section */}
      <LaparoscopicHighlightsSection />

      {/* Advanced Technology & Equipment We Use */}
      <SpecialtyEquipmentSection pageKey="laparoscopic" />

      {/* Real Patient Recovery Stories & Testimonials */}
      <TestimonialsSection pageKey="laparoscopic" />
    </div>
  )
}
