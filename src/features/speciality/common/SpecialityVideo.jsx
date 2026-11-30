import ejazHomeVideo from '../../../assets/home/ejaz-home.mp4'

export default function SpecialityVideo() {
  return (
    <div className="mt-8 pt-6 border-t border-slate-200">
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 shadow-xs bg-slate-900">
        <video
          src={ejazHomeVideo}
          className="block w-full aspect-video object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      </div>
    </div>
  )
}
