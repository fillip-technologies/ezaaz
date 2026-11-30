import enHome from '../../i18n/locales/en/home/data.json'
import hiHome from '../../i18n/locales/hi/home/data.json'
import { SPECIALITY_EQUIPMENT_PAGES } from './specialityEquipment'

// Pages where TestimonialsSection ("Patients' Stories") is displayed.
// Keys must match TESTIMONIAL_PAGE_KEYS in the server's site.model.js.
export const TESTIMONIAL_PAGES = [
  { key: 'home', title: 'Home page' },
  ...SPECIALITY_EQUIPMENT_PAGES.map(({ key, title }) => ({ key, title })),
]

export const ALL_TESTIMONIAL_PAGE_KEYS = TESTIMONIAL_PAGES.map((p) => p.key)

export const BUILT_IN_TESTIMONIALS_HEADING = {
  title: { en: enHome.testimonials.title, hi: hiHome.testimonials?.title || '' },
  subtitle: { en: enHome.testimonials.subtitle, hi: hiHome.testimonials?.subtitle || '' },
}

const hiStories = hiHome.testimonials?.stories || []

export const BUILT_IN_TESTIMONIALS = (enHome.testimonials?.stories || []).map((enStory, i) => {
  const hiStory = hiStories[i] || {}
  return {
    id: enStory.id || `story-${i + 1}`,
    image: '',
    quote: { en: enStory.quote || enStory.headline || '', hi: hiStory.quote || hiStory.headline || '' },
    name: { en: enStory.name || '', hi: hiStory.name || '' },
    location: { en: enStory.location || '', hi: hiStory.location || '' },
    procedure: { en: enStory.procedure || '', hi: hiStory.procedure || '' },
    doctor: { en: enStory.doctor || '', hi: hiStory.doctor || '' },
    fullStory: { en: enStory.fullStory || '', hi: hiStory.fullStory || '' },
    // The built-in stories show on every page that has the section, so the admin form starts with all
    // pages ticked. Otherwise the first save would remove the stories from every speciality page.
    pages: ALL_TESTIMONIAL_PAGE_KEYS,
  }
})
