import { PAGE_BANNERS } from './pageBanners'

// Speciality pages whose video the admin can replace (/master/settings/speciality-videos). The keys are the
// pages' banner keys; they must match SPECIALITY_VIDEO_KEYS in the backend's site.model.js.
export const SPECIALITY_VIDEO_PAGES = PAGE_BANNERS.filter((b) => b.group === 'Specialities').map(({ key, title }) => ({ key, title }))
