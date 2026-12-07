import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { assetUrl, siteApi } from '../../api'
import defaultIntroVideo from '../../assets/intro-videos.mp4'
import defaultHeroVideo from '../../assets/home/ejaz-home.mp4'
import { DEFAULT_PAGE_BANNERS } from './pageBanners'
import { SPECIALITY_EQUIPMENT_CONFIG, equipmentPresetImage, hiddenEquipmentPages } from './specialityEquipment'
import { BUILT_IN_TESTIMONIALS, BUILT_IN_TESTIMONIALS_HEADING } from './testimonialPages'
import { BUILT_IN_PROCEDURES, presetImage } from '../home/procedureCards'

// Site settings managed in the admin panel: the welcome intro and home header videos
// (/master/settings/videos), the home header stats (/master/settings/home-stats), the home
// "Advanced Surgical Procedures" section (/master/settings/procedures) and the inner pages' top
// banners (/master/settings/page-banners).
// Fetched once per page load and shared by every component below.
let settingsPromise = null

function loadSettings() {
  if (!settingsPromise) {
    settingsPromise = siteApi.get().catch((err) => {
      settingsPromise = null // allow a retry on the next mount
      throw err
    })
  }
  return settingsPromise
}

export const DEFAULT_VIDEOS = { intro: defaultIntroVideo, hero: defaultHeroVideo }
// Built-in video of the speciality pages (the same clip as the home header)
export const DEFAULT_SPECIALITY_VIDEO = defaultHeroVideo

// If the API is slow, show the built-in content rather than leave the page waiting
const SETTINGS_TIMEOUT_MS = 3000

// The settings once loaded, or null if the request failed or timed out. `undefined` while waiting.
function useSettings() {
  const [settings, setSettings] = useState(undefined)

  useEffect(() => {
    let cancelled = false
    const timeout = new Promise((resolve) => setTimeout(resolve, SETTINGS_TIMEOUT_MS, null))
    Promise.race([loadSettings(), timeout])
      .catch(() => null)
      .then((data) => !cancelled && setSettings(data ?? null))
    return () => {
      cancelled = true
    }
  }, [])

  return settings
}

// Video URL for `key` ('intro' | 'hero'): the uploaded one, else the built-in default.
// '' until the settings have loaded, so the browser never starts downloading the default
// only to swap it for the uploaded video.
export function useSiteVideo(key) {
  const settings = useSettings()
  if (settings === undefined) return ''
  const uploaded = settings?.[`${key}Video`]
  return uploaded ? assetUrl(uploaded) : DEFAULT_VIDEOS[key]
}

// Video for speciality page `key` (see specialityVideos.js): its own upload, else the admin's default
// speciality video, else the built-in home header video. '' until the settings have loaded.
export function useSpecialityVideo(key) {
  const settings = useSettings()
  if (settings === undefined) return ''
  const uploaded = settings?.specialityVideos?.[key] || settings?.specialityVideos?.default
  return uploaded ? assetUrl(uploaded) : DEFAULT_SPECIALITY_VIDEO
}

// Top banner image URL of page `key` (see pageBanners.js): the uploaded one, else the built-in image.
// '' until the settings have loaded, for the same reason as useSiteVideo.
export function usePageBanner(key) {
  const settings = useSettings()
  if (settings === undefined) return ''
  const uploaded = settings?.pageBanners?.[key]
  return uploaded ? assetUrl(uploaded) : DEFAULT_PAGE_BANNERS[key]
}

// Home header stats as [{ icon, value, label }] in the current language: the admin's list,
// else the built-in numbers from the translations. null until the settings have loaded.
export function useHeroStats() {
  const settings = useSettings()
  const { t, i18n } = useTranslation('home')
  if (settings === undefined) return null

  const custom = settings?.heroStats
  if (custom?.length) {
    const isHindi = i18n.language === 'hi'
    return custom.map((s) => ({ icon: s.icon, value: s.value, label: (isHindi && s.label?.hi) || s.label?.en || '' }))
  }
  const builtIn = t('hero.stats', { returnObjects: true })
  return (Array.isArray(builtIn) ? builtIn : []).map((s) => ({ icon: s.id, value: s.value, label: s.label }))
}

// Home page "Advanced Surgical Procedures" section in the current language:
// { title, subtitle, cards: [{ id, image, title, subtitle, description, href }] }. Heading and cards each
// fall back to the built-in content while the admin hasn't saved their own. null until loaded.
export function useProcedures() {
  const settings = useSettings()
  const { t, i18n } = useTranslation('home')
  if (settings === undefined) return null

  const isHindi = i18n.language === 'hi'
  const pick = (field) => (isHindi && field?.hi) || field?.en || ''
  const saved = settings?.procedures
  const cards = saved?.cards?.length ? saved.cards : BUILT_IN_PROCEDURES

  return {
    title: pick(saved?.title) || t('whyChoose.title'),
    subtitle: pick(saved?.subtitle) || t('whyChoose.subtitle'),
    cards: cards.map((card, i) => ({
      id: card.id || card.preset || String(i),
      image: card.image ? assetUrl(card.image) : presetImage(card.preset),
      title: pick(card.title),
      subtitle: pick(card.subtitle),
      description: pick(card.description),
      href: card.href || '',
    })),
  }
}

// "Advanced Technology & Equipment We Use" section for a speciality page (`key` from
// specialityEquipment.js) in the current language. Falls back from the page's own saved values
// to the shared `default` machines (when the page uses shared equipment), then to built-in data.
// null until the settings have loaded.
export function useSpecialityEquipment(key) {
  const settings = useSettings()
  const { i18n } = useTranslation()
  if (settings === undefined) return null

  const isHindi = i18n.language === 'hi'
  const pick = (field) => (isHindi && field?.hi) || field?.en || ''
  const builtIn = SPECIALITY_EQUIPMENT_CONFIG[key] || SPECIALITY_EQUIPMENT_CONFIG.default
  const savedPage = settings?.specialityEquipment?.[key]
  const savedDefault = settings?.specialityEquipment?.default

  const rawMachines = savedPage?.machines?.length
    ? savedPage.machines
    : !builtIn.ownBuiltInMachines && savedDefault?.machines?.length
      ? savedDefault.machines
      : builtIn.machines

  return {
    hidden: hiddenEquipmentPages(settings).some((page) => page === 'all' || page === key),
    titlePrefix: pick(savedPage?.titlePrefix) || pick(builtIn.titlePrefix),
    titleHighlight: pick(savedPage?.titleHighlight) || pick(builtIn.titleHighlight),
    description: pick(savedPage?.description) || pick(builtIn.description),
    machines: rawMachines.map((m, i) => ({
      id: m.id || `${m.preset || 'machine'}-${i}`,
      image: m.image ? assetUrl(m.image) : equipmentPresetImage(m.preset),
      fallbackImage: equipmentPresetImage(m.preset),
      tag: pick(m.tag),
      name: pick(m.name),
      description: pick(m.description),
      specs: (m.specs || []).map(pick).filter(Boolean),
    })),
  }
}

// "Patients' Stories" section for `pageKey` ('home' or a speciality page key in testimonialPages.js).
// When custom stories exist in DB, only stories ticked for `pageKey` are returned; before customization,
// all built-in stories are shown on every page. null until the settings have loaded.
export function useTestimonials(pageKey = 'home') {
  const settings = useSettings()
  const { i18n } = useTranslation()
  if (settings === undefined) return null

  const isHindi = i18n.language === 'hi'
  const pick = (field) => (isHindi && field?.hi) || field?.en || ''
  const saved = settings?.testimonials
  const hasCustomStories = (saved?.stories || []).length > 0
  const sourceStories = hasCustomStories
    ? saved.stories.filter((s) => (Array.isArray(s.pages) ? s.pages : ['home']).includes(pageKey))
    : BUILT_IN_TESTIMONIALS

  return {
    title: pick(saved?.title) || pick(BUILT_IN_TESTIMONIALS_HEADING.title),
    subtitle: pick(saved?.subtitle) || pick(BUILT_IN_TESTIMONIALS_HEADING.subtitle),
    stories: sourceStories.map((s, i) => ({
      id: s.id || `story-${i}`,
      image: s.image ? assetUrl(s.image) : '',
      quote: pick(s.quote),
      name: pick(s.name),
      location: pick(s.location),
      procedure: pick(s.procedure),
      doctor: pick(s.doctor),
      fullStory: pick(s.fullStory) || pick(s.quote),
    })),
  }
}
