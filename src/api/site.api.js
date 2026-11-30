import { http } from './client'

// Website: { introVideo, heroVideo, heroStats, pageBanners, specialityVideos, specialityEquipment, procedures, testimonials } — '' / [] = use built-in defaults
export const siteApi = {
  get: () => http.get('/site-settings', { auth: false }).then((res) => res.data),
}

// Admin panel: Settings → Website videos (`key` = 'intro' | 'hero'), Home page stats and Page banners
export const adminSiteApi = {
  get: () => http.get('/admin/site-settings').then((res) => res.data),
  uploadVideo: (key, file) => {
    const form = new FormData()
    form.append('video', file)
    return http.post(`/admin/site-settings/videos/${key}`, form).then((res) => res.data)
  },
  resetVideo: (key) => http.delete(`/admin/site-settings/videos/${key}`).then((res) => res.data),
  // `key` = a page key from features/site/pageBanners.js
  uploadPageBanner: (key, file) => {
    const form = new FormData()
    form.append('image', file)
    return http.post(`/admin/site-settings/banners/${key}`, form).then((res) => res.data)
  },
  resetPageBanner: (key) => http.delete(`/admin/site-settings/banners/${key}`).then((res) => res.data),
  // [{ icon, value, label: { en, hi } }]; [] = back to the built-in numbers
  // `key` = 'default' or a speciality page key from features/site/specialityVideos.js
  uploadSpecialityVideo: (key, file) => {
    const form = new FormData()
    form.append('video', file)
    return http.post(`/admin/site-settings/speciality-videos/${key}`, form).then((res) => res.data)
  },
  resetSpecialityVideo: (key) => http.delete(`/admin/site-settings/speciality-videos/${key}`).then((res) => res.data),
  saveHeroStats: (heroStats) => http.put('/admin/site-settings/hero-stats', { heroStats }).then((res) => res.data),
  // { title: { en, hi }, subtitle: { en, hi }, cards: [{ _id?, preset, title, subtitle, description, href }] };
  // no cards = back to the built-in section. Card images are set separately, after the card is saved.
  saveProcedures: (procedures) => http.put('/admin/site-settings/procedures', procedures).then((res) => res.data),
  uploadProcedureImage: (cardId, file) => {
    const form = new FormData()
    form.append('image', file)
    return http.post(`/admin/site-settings/procedures/cards/${cardId}/image`, form).then((res) => res.data)
  },
  removeProcedureImage: (cardId) =>
    http.delete(`/admin/site-settings/procedures/cards/${cardId}/image`).then((res) => res.data),
  // `key` = 'default' or a speciality page key from features/site/specialityEquipment.js
  saveSpecialityEquipment: (key, equipment) =>
    http.put(`/admin/site-settings/speciality-equipment/${key}`, equipment).then((res) => res.data),
  uploadSpecialityEquipmentImage: (key, machineId, file) => {
    const form = new FormData()
    form.append('image', file)
    return http.post(`/admin/site-settings/speciality-equipment/${key}/machines/${machineId}/image`, form).then((res) => res.data)
  },
  removeSpecialityEquipmentImage: (key, machineId) =>
    http.delete(`/admin/site-settings/speciality-equipment/${key}/machines/${machineId}/image`).then((res) => res.data),
  // { title: { en, hi }, subtitle: { en, hi }, stories: [{ _id?, quote, name, location, procedure, doctor, fullStory, pages }] }
  saveTestimonials: (testimonials) => http.put('/admin/site-settings/testimonials', testimonials).then((res) => res.data),
  uploadTestimonialImage: (storyId, file) => {
    const form = new FormData()
    form.append('image', file)
    return http.post(`/admin/site-settings/testimonials/stories/${storyId}/image`, form).then((res) => res.data)
  },
  removeTestimonialImage: (storyId) =>
    http.delete(`/admin/site-settings/testimonials/stories/${storyId}/image`).then((res) => res.data),
}
