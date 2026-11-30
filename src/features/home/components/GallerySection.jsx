import { useState, useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Maximize2, X, ChevronLeft, ChevronRight, Camera, Video, ArrowRight } from 'lucide-react'
import galleryBg from '../../../assets/home/gallery-bg.jpg'

// Real Laboratory Images
import labImg27 from '../../../assets/Laboratory/27.png'
import labImg33 from '../../../assets/Laboratory/33.jpg'
import labImg34 from '../../../assets/Laboratory/34.jpg'
import labImg35 from '../../../assets/Laboratory/35.jpg'
import labImg36 from '../../../assets/Laboratory/36.jpg'
import labImg37 from '../../../assets/Laboratory/37.jpg'

// Real Nursing Images
import nursingTeam from '../../../assets/Nursing/team-portrait.png'
import nursingImg14 from '../../../assets/Nursing/14.jpg'
import nursingImg16 from '../../../assets/Nursing/16.jpg'
import nursingImg44 from '../../../assets/Nursing/44.jpg'
import nursingImg45 from '../../../assets/Nursing/45.jpg'
import nursingImg46 from '../../../assets/Nursing/46.jpg'
import nursingImg47 from '../../../assets/Nursing/47.jpg'

// Local Facility Images
import modularOtImg from '../../../assets/OT-PHOTOS/DSC00453.JPG'
import otImg761 from '../../../assets/OT-PHOTOS/DSC00761.JPG'
import icuImg from '../../../assets/home/procedures/icu.png'

// Real Orthopedic Images
import orthoImg1 from '../../../assets/Orthopaedic-images/DSC00001.JPG'
import orthoImg33 from '../../../assets/Orthopaedic-images/DSC00033.JPG'
import orthoImg37 from '../../../assets/Orthopaedic-images/DSC00037.JPG'
import orthoImg47 from '../../../assets/Orthopaedic-images/DSC00047.JPG'
import { DUMP_GALLERY_PHOTOS } from '../../gallery/dumpImagesData'
import { toPhotoCard, useGallery } from '../../gallery/useGallery'

const BUILT_IN_ROW_1 = [
  DUMP_GALLERY_PHOTOS[0],
  DUMP_GALLERY_PHOTOS[1],
  DUMP_GALLERY_PHOTOS[15],
  {
    id: 'nurse-team',
    title: 'Hospital Care & Clinical Nursing Team',
    categoryLabel: 'Clinical Care Team',
    image: nursingTeam,
    position: 'center center'
  },
  {
    id: 'lab-27',
    title: 'Mindray Immunoassay Diagnostics',
    categoryLabel: 'Laboratory Pathology',
    image: labImg27,
    position: 'center 20%'
  },
  {
    id: 'ot-1',
    title: 'Modular Operation Theatre Suite',
    categoryLabel: 'Surgical Suite',
    image: modularOtImg,
    position: 'center center'
  },
  {
    id: 'ortho-33',
    title: 'Advanced Total Knee Replacement Surgery',
    categoryLabel: 'Orthopedic Surgery',
    image: orthoImg33,
    position: 'center center'
  },
  {
    id: 'ortho-1',
    title: 'Dr. I. Akram — Senior Orthopaedic Surgeon',
    categoryLabel: 'Orthopedic Specialist',
    image: orthoImg1,
    position: 'center 20%'
  },
  {
    id: 'nurse-14',
    title: 'Inpatient Clinical Records Review',
    categoryLabel: 'Nursing Care',
    image: nursingImg14,
    position: 'center 20%'
  },
  {
    id: 'lab-33',
    title: 'Biochemical Diagnostics Pipetting',
    categoryLabel: 'Diagnostic Lab',
    image: labImg33,
    position: 'center 25%'
  },
  {
    id: 'nurse-44',
    title: 'Specialized Hand Bandaging & Wound Care',
    categoryLabel: 'Patient Care',
    image: nursingImg44,
    position: 'center 25%'
  },
  {
    id: 'lab-35',
    title: 'Microscopic Cellular Pathology Analysis',
    categoryLabel: 'Diagnostic Lab',
    image: labImg35,
    position: 'center 25%'
  },
  {
    id: 'nurse-46',
    title: 'Multi-Para Vital Sign Telemetry',
    categoryLabel: 'Critical Nursing',
    image: nursingImg46,
    position: 'center 25%'
  }
]

const BUILT_IN_ROW_2 = [
  DUMP_GALLERY_PHOTOS[2],
  DUMP_GALLERY_PHOTOS[30],
  DUMP_GALLERY_PHOTOS[28],
  {
    id: 'nurse-45',
    title: 'Intravenous (IV) Infusion Therapy',
    categoryLabel: 'Nursing Care',
    image: nursingImg45,
    position: 'center 20%'
  },
  {
    id: 'lab-34',
    title: 'Automated Chemistry Analyzer Station',
    categoryLabel: 'Laboratory Pathology',
    image: labImg34,
    position: 'center 25%'
  },
  {
    id: 'icu-1',
    title: 'Advanced Critical Care (ICU)',
    categoryLabel: 'Intensive Care',
    image: icuImg,
    position: 'center center'
  },
  {
    id: 'nurse-16',
    title: 'Compassionate Bedside Patient Nursing',
    categoryLabel: 'Patient Support',
    image: nursingImg16,
    position: 'center 20%'
  },
  {
    id: 'lab-36',
    title: 'Precision Micro-Pipette Hematology',
    categoryLabel: 'Diagnostic Lab',
    image: labImg36,
    position: 'center 25%'
  },
  {
    id: 'ot-2',
    title: 'Sterile Surgical OT Environment',
    categoryLabel: 'Operation Theatre',
    image: otImg761,
    position: 'center center'
  },
  {
    id: 'ortho-37',
    title: 'Joint Reconstruction in Modular OT',
    categoryLabel: 'Orthopedic Surgery',
    image: orthoImg37,
    position: 'center center'
  },
  {
    id: 'ortho-47',
    title: 'Precision Lower Limb Alignment & Surgery',
    categoryLabel: 'Orthopedic Surgery',
    image: orthoImg47,
    position: 'center center'
  },
  {
    id: 'nurse-47',
    title: 'Post-Operative Recovery Patient Monitoring',
    categoryLabel: 'Nursing Care',
    image: nursingImg47,
    position: 'center 25%'
  },
  {
    id: 'lab-37',
    title: 'Blood Specimen Verification & Testing',
    categoryLabel: 'Clinical Pathology',
    image: labImg37,
    position: 'center 25%'
  }
]

// Each marquee row repeats until it has at least this many tiles so small sets still loop seamlessly
const MIN_ROW_TILES = 8

function fillRow(items) {
  if (!items.length) return []
  const row = []
  while (row.length < MIN_ROW_TILES) row.push(...items)
  return row
}

function goToRoute(path) {
  if (window.history?.pushState) {
    window.history.pushState(null, '', path)
    window.dispatchEvent(new PopStateEvent('popstate', { state: null }))
    window.dispatchEvent(new CustomEvent('app-route-change', { detail: path }))
  } else {
    window.location.assign(path)
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
}

export default function GallerySection() {
  const { t, i18n } = useTranslation('home')
  const isHindi = i18n?.language === 'hi'
  const { photos, loading } = useGallery()
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null)

  const { row1Base, row2Base, allPhotos } = useMemo(() => {
    if (photos.length > 0) {
      const cards = photos.map((p) => toPhotoCard(p, isHindi))
      const marked = cards.filter((p) => p.showOnHome)
      const active = marked.length > 0 ? marked : cards
      const half = Math.ceil(active.length / 2)
      const r1 = active.slice(0, half)
      const r2 = active.length > 1 ? active.slice(half) : []
      return { row1Base: r1, row2Base: r2, allPhotos: [...r1, ...r2] }
    }
    return {
      row1Base: BUILT_IN_ROW_1,
      row2Base: BUILT_IN_ROW_2,
      allPhotos: [...BUILT_IN_ROW_1, ...BUILT_IN_ROW_2],
    }
  }, [photos, isHindi])

  // Keyboard navigation for Lightbox modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedPhotoIndex === null || !allPhotos.length) return
      if (e.key === 'Escape') setSelectedPhotoIndex(null)
      if (e.key === 'ArrowRight') {
        setSelectedPhotoIndex((prev) => (prev + 1) % allPhotos.length)
      }
      if (e.key === 'ArrowLeft') {
        setSelectedPhotoIndex((prev) => (prev - 1 + allPhotos.length) % allPhotos.length)
      }
    }

    if (selectedPhotoIndex !== null) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedPhotoIndex, allPhotos.length])

  // Duplicated arrays for seamless continuous infinite marquee
  const row1 = fillRow(row1Base)
  const row2 = fillRow(row2Base)
  const trackRow1 = [...row1, ...row1]
  const trackRow2 = [...row2, ...row2]

  const openLightbox = (item) => {
    const idx = allPhotos.findIndex((p) => p.id === item.id)
    setSelectedPhotoIndex(idx !== -1 ? idx : 0)
  }

  const selectedPhoto =
    selectedPhotoIndex !== null && selectedPhotoIndex < allPhotos.length ? allPhotos[selectedPhotoIndex] : null

  const renderTile = (item, key) => {
    const badge = item.categoryLabel || item.category || ''
    return (
      <div
        key={key}
        onClick={() => openLightbox(item)}
        className="group relative shrink-0 w-[240px] sm:w-[300px] md:w-[340px] h-[170px] sm:h-[210px] md:h-[230px] rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-200 border border-slate-200/80 shadow-[0_4px_16px_rgba(0,0,0,0.04)] hover:shadow-xl hover:shadow-blue-900/15 cursor-pointer transition-all duration-300 hover:-translate-y-1"
      >
        <img
          src={item.image}
          alt={item.alt || item.title || 'Ejaz Hospital'}
          loading="eager"
          decoding="async"
          style={{ objectPosition: item.position || 'center' }}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
        />

        {/* Subtle Hover Gradient & Information Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 sm:p-5">
          <div className="self-end">
            <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 shadow-sm transition-transform duration-300 group-hover:scale-110">
              <Maximize2 className="w-4 h-4" />
            </span>
          </div>

          <div>
            {badge && (
              <span className="text-[10px] sm:text-[11px] font-semibold text-blue-200 uppercase tracking-wider">
                {badge}
              </span>
            )}
            {item.title && (
              <h4 className="text-white text-sm sm:text-base font-bold drop-shadow-sm line-clamp-1 mt-0.5">
                {item.title}
              </h4>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <section
      id="gallery"
      className="relative w-full bg-white text-slate-800 py-18 sm:py-24 lg:py-28 border-t border-slate-200/80 overflow-hidden scroll-mt-24"
    >
      {/* Halftone Pattern Background Image */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <img
          src={galleryBg}
          alt=""
          className="w-full h-full object-cover object-center opacity-90"
        />
      </div>

      {/* Header Container: Only Gallery */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mb-8 sm:mb-10">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {t('gallery.title') || 'Gallery'}
          </h2>
        </div>
      </div>

      {/* Dual Row Continuous Infinite Marquee Gallery */}
      {loading ? (
        <div className="relative z-10 w-full space-y-4 sm:space-y-6 px-3 overflow-hidden" aria-hidden="true">
          {[0, 1].map((rowIdx) => (
            <div key={rowIdx} className="flex gap-4 sm:gap-6">
              {[0, 1, 2, 3, 4].map((cardIdx) => (
                <div
                  key={cardIdx}
                  className="shrink-0 w-[240px] sm:w-[300px] md:w-[340px] h-[170px] sm:h-[210px] md:h-[230px] rounded-2xl sm:rounded-3xl bg-slate-200/70 animate-pulse"
                />
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="relative z-10 w-full space-y-4 sm:space-y-6 overflow-hidden">
          {/* Row 1: Scrolling Left */}
          <div className="relative w-full overflow-hidden">
            <div className="gallery-track-left gap-4 sm:gap-6 px-3">
              {trackRow1.map((item, index) => renderTile(item, `r1-${item.id}-${index}`))}
            </div>
          </div>

          {/* Row 2: Scrolling Right */}
          {trackRow2.length > 0 && (
            <div className="relative w-full overflow-hidden">
              <div className="gallery-track-right gap-4 sm:gap-6 px-3">
                {trackRow2.map((item, index) => renderTile(item, `r2-${item.id}-${index}`))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Bottom Actions linking to dedicated Photo & Video Gallery pages */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mt-8 sm:mt-12 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={() => goToRoute('/gallery/photos')}
          className="px-5 py-2.5 rounded-full bg-[#003a70] hover:bg-[#00284d] text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all hover:scale-102 cursor-pointer"
        >
          <Camera className="w-4 h-4" />
          <span>{isHindi ? 'सभी फोटो गैलरी देखें' : 'View Full Photo Gallery'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => goToRoute('/gallery/videos')}
          className="px-5 py-2.5 rounded-full bg-[#ea580c] hover:bg-[#c44322] text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md shadow-orange-500/20 transition-all hover:scale-102 cursor-pointer"
        >
          <Video className="w-4 h-4" />
          <span>{isHindi ? 'अस्पताल वीडियो गैलरी देखें' : 'Watch Hospital Videos'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Lightbox Modal */}
      {selectedPhotoIndex !== null && selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedPhotoIndex(null)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 transition-all duration-300"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setSelectedPhotoIndex(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-60 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer border border-white/20"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setSelectedPhotoIndex((prev) => (prev - 1 + allPhotos.length) % allPhotos.length)
            }}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-60 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer border border-white/20"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setSelectedPhotoIndex((prev) => (prev + 1) % allPhotos.length)
            }}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-60 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer border border-white/20"
            aria-label="Next photo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-slate-900 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col"
          >
            {/* Modal Image */}
            <div className="relative w-full max-h-[75vh] overflow-hidden bg-black flex items-center justify-center">
              <img
                src={selectedPhoto.image}
                alt={selectedPhoto.alt || selectedPhoto.title || ''}
                className="w-full h-auto max-h-[75vh] object-contain"
              />
            </div>

            {/* Modal Footer Caption */}
            <div className="p-4 sm:p-5 bg-slate-900 text-white flex items-center justify-between border-t border-white/10">
              <div>
                {(selectedPhoto.categoryLabel || selectedPhoto.category) && (
                  <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
                    {selectedPhoto.categoryLabel || selectedPhoto.category}
                  </span>
                )}
                {selectedPhoto.title && (
                  <h3 className="text-base sm:text-lg font-bold tracking-tight mt-0.5">
                    {selectedPhoto.title}
                  </h3>
                )}
              </div>
              <div className="text-white/60 text-xs font-medium px-3 py-1 rounded-full bg-white/10">
                {selectedPhotoIndex + 1} / {allPhotos.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
