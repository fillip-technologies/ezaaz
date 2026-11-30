import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, Play } from 'lucide-react'
import hospitalVideo1 from '../../assets/Videos/videos-1.mp4'
import thumbHospital1 from '../../assets/OT-PHOTOS/DSC00761.JPG'
import { toVideoCard, useGallery, youtubeEmbedUrl } from './useGallery'

const BUILT_IN_VIDEOS = [
  {
    id: 'vid-hospital-overview',
    thumbnail: thumbHospital1,
    videoSrc: hospitalVideo1,
    youtubeId: '',
    title: '',
    duration: '',
  },
]

// Adaptive Cinematic Player with Ambient Blur Background (handles both uploaded files & YouTube links)
function AmbientVideoCard({ video }) {
  const [isPortrait, setIsPortrait] = useState(false)
  const [playingYoutube, setPlayingYoutube] = useState(false)

  const handleLoadedMetadata = (e) => {
    if (e.target.videoHeight > e.target.videoWidth) {
      setIsPortrait(true)
    }
  }

  return (
    <div
      className={`relative w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800/80 shadow-xl hover:shadow-2xl transition-all duration-300 ${
        isPortrait ? 'aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/9]' : 'aspect-[16/10] sm:aspect-[16/9]'
      }`}
    >
      {/* Ambient Blurred Colored Glow (fills letterbox space seamlessly) */}
      {video.thumbnail && (
        <img
          src={video.thumbnail}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-40 scale-125 pointer-events-none select-none transition-opacity"
        />
      )}
      <div className="absolute inset-0 bg-slate-950/60 pointer-events-none select-none" />

      {video.youtubeId ? (
        playingYoutube ? (
          <iframe
            src={youtubeEmbedUrl(video.youtubeId)}
            title={video.title || 'Hospital video'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="relative z-10 w-full h-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlayingYoutube(true)}
            aria-label={video.title ? `Play ${video.title}` : 'Play video'}
            className="group relative z-10 w-full h-full flex items-center justify-center cursor-pointer"
          >
            {video.thumbnail && (
              <img
                src={video.thumbnail}
                alt={video.title || 'Hospital video'}
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-slate-950/35 group-hover:bg-slate-950/20 transition-colors" />
            <span className="relative z-10 w-16 h-16 rounded-full bg-[#ea580c] text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
              <Play className="w-7 h-7 fill-current ml-0.5" />
            </span>
            {(video.title || video.duration) && (
              <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-slate-950/90 to-transparent p-4 text-left flex items-end justify-between gap-2">
                {video.title && <p className="text-white text-sm font-bold line-clamp-1">{video.title}</p>}
                {video.duration && (
                  <span className="shrink-0 rounded-md bg-black/70 px-2 py-0.5 text-xs font-semibold text-white">
                    {video.duration}
                  </span>
                )}
              </div>
            )}
          </button>
        )
      ) : (
        <video
          src={video.videoSrc}
          poster={video.thumbnail}
          controls
          playsInline
          preload="metadata"
          onLoadedMetadata={handleLoadedMetadata}
          className="relative z-10 w-full h-full object-contain mx-auto drop-shadow-2xl"
        />
      )}
    </div>
  )
}

export default function VideosView() {
  const { i18n } = useTranslation()
  const isHindi = i18n?.language === 'hi'
  const { videos: apiVideos, loading } = useGallery()

  const galleryVideos = useMemo(
    () => (apiVideos.length > 0 ? apiVideos.map((v) => toVideoCard(v, isHindi)) : BUILT_IN_VIDEOS),
    [apiVideos, isHindi],
  )

  return (
    <div className="w-full bg-[#f8fafc] text-slate-800 min-h-screen pt-24 sm:pt-28 pb-16 sm:pb-24 font-sans">
      {/* Top Header & Navigation */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <a
                href="/"
                className="text-xs sm:text-sm font-semibold text-[#003a70] hover:text-[#00284d] flex items-center gap-1.5 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                {isHindi ? 'होम पेज पर वापस' : 'Back to Home'}
              </a>
              <span className="text-slate-300 text-xs">/</span>
              <span className="text-xs sm:text-sm text-slate-500 font-medium">
                {isHindi ? 'वीडियो गैलरी' : 'Video Gallery'}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              {isHindi ? (
                <>
                  अस्पताल <span className="text-[#ea580c]">वीडियो गैलरी</span>
                </>
              ) : (
                <>
                  Hospital <span className="text-[#ea580c]">Video Gallery</span>
                </>
              )}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-3.5 py-1.5 rounded-full bg-white text-slate-700 text-xs font-semibold border border-slate-200 shadow-xs">
              {loading ? '…' : `${galleryVideos.length} ${isHindi ? 'वीडियो' : galleryVideos.length === 1 ? 'Video' : 'Videos'}`}
            </span>
          </div>
        </div>
      </div>

      {/* Pure Videos Grid - 3 Columns in a Row */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <div key={i} className="aspect-[16/10] sm:aspect-[16/9] rounded-2xl bg-slate-200/70 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {galleryVideos.map((video) => (
              <AmbientVideoCard key={video.id} video={video} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
