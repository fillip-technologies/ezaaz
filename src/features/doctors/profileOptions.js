// Shared by the admin doctor form and the public profile page. Values must match the backend
// (src/modules/doctor/doctor.model.js: HIGHLIGHT_ICONS, HIGHLIGHT_COLORS, PROFILE_SECTIONS).
import { Award, Briefcase, GraduationCap, ShieldCheck, Star, Trophy } from 'lucide-react'

export const HIGHLIGHT_ICONS = [
  { value: 'award', label: 'Award', Icon: Award },
  { value: 'graduation', label: 'Graduation cap', Icon: GraduationCap },
  { value: 'shield', label: 'Shield (certified)', Icon: ShieldCheck },
  { value: 'trophy', label: 'Trophy', Icon: Trophy },
  { value: 'star', label: 'Star', Icon: Star },
  { value: 'briefcase', label: 'Briefcase', Icon: Briefcase },
]

// Tailwind classes are written out in full so the build keeps them
export const HIGHLIGHT_COLORS = [
  { value: 'blue', label: 'Blue', pill: 'bg-blue-400/20 text-blue-200 border-blue-300/30', icon: 'text-blue-300' },
  { value: 'amber', label: 'Gold', pill: 'bg-amber-400/20 text-amber-200 border-amber-300/30', icon: 'text-amber-300' },
  { value: 'emerald', label: 'Green', pill: 'bg-emerald-400/20 text-emerald-200 border-emerald-300/30', icon: 'text-emerald-300' },
  { value: 'pink', label: 'Pink', pill: 'bg-pink-400/20 text-pink-200 border-pink-300/30', icon: 'text-pink-300' },
  { value: 'orange', label: 'Orange', pill: 'bg-orange-400/20 text-orange-200 border-orange-300/30', icon: 'text-orange-300' },
  { value: 'purple', label: 'Purple', pill: 'bg-purple-400/20 text-purple-200 border-purple-300/30', icon: 'text-purple-300' },
]

export const highlightIcon = (value) => (HIGHLIGHT_ICONS.find((i) => i.value === value) || HIGHLIGHT_ICONS[0]).Icon
export const highlightColor = (value) => HIGHLIGHT_COLORS.find((c) => c.value === value) || HIGHLIGHT_COLORS[0]

// Profile sections and the heading the website shows when the admin leaves it empty
export const PROFILE_SECTIONS = [
  { key: 'specializations', en: 'Key Specializations & Clinical Areas', hi: 'विशेषज्ञता एवं क्लिनिकल अनुभव' },
  { key: 'experience', en: 'Clinical Experience & Hospital Appointments', hi: 'क्लिनिकल अनुभव एवं अस्पताल पदभार' },
  { key: 'education', en: 'Education & Clinical Fellowships', hi: 'शैक्षणिक योग्यता एवं प्रशिक्षण' },
  { key: 'licensure', en: 'Medical Registration & Clinical Accreditations', hi: 'लाइसेंस, NMC रजिस्ट्रेशन एवं मान्यताएं' },
  { key: 'awards', en: 'Awards & Academic Honors', hi: 'शैक्षणिक पुरस्कार एवं सम्मान' },
  { key: 'publications', en: 'Selected Peer-Reviewed Publications', hi: 'शोध पत्र एवं प्रकाशन' },
]
