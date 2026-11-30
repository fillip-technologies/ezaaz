import { useSpecialityVideo } from '../../site/useSiteSettings'

// Video under a speciality page's introduction. `pageKey` picks the page's own video from the admin panel
// (Settings → Speciality videos); see features/site/specialityVideos.js for the keys.
export default function SpecialityVideo({ pageKey }) {
  const src = useSpecialityVideo(pageKey)

  return (
    <div className="mt-8 pt-6 border-t border-slate-200">
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 shadow-xs bg-slate-900">
        {src ? (
          <video
            key={src}
            src={src}
            className="block w-full aspect-video object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        ) : (
          // Same size while the settings load, so the page doesn't jump
          <div className="w-full aspect-video" aria-hidden="true" />
        )}
      </div>
    </div>
  )
}
