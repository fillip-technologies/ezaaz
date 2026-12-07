import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react'
import { useSpecialityEquipment } from '../../site/useSiteSettings'

const pad2 = (n) => String(n).padStart(2, '0')

// "Advanced Technology & Equipment We Use" showcase on speciality pages (`pageKey` from
// features/site/specialityEquipment.js). Content is managed in Admin → Settings → Speciality
// equipment, falling back to each page's built-in text and images.
export default function SpecialtyEquipmentSection({ pageKey = 'default' }) {
  const { i18n } = useTranslation()
  const isHindi = i18n.language === 'hi'
  const equipment = useSpecialityEquipment(pageKey)
  const [activeIdx, setActiveIdx] = useState(0)
  const [failedImages, setFailedImages] = useState({})

  if (!equipment) {
    return (
      <section className="relative w-full bg-white py-8 sm:py-10 lg:py-12 border-b border-slate-200/80" aria-hidden="true">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="h-8 w-72 rounded-lg bg-slate-100 mb-3" />
          <div className="h-4 w-full max-w-xl rounded bg-slate-100 mb-6" />
          <div className="h-[360px] rounded-2xl sm:rounded-3xl bg-slate-100 animate-pulse" />
        </div>
      </section>
    )
  }

  const { titlePrefix, titleHighlight, description, machines } = equipment
  if (equipment.hidden || !machines.length) return null

  const safeIdx = activeIdx < machines.length ? activeIdx : 0
  const currentMachine = machines[safeIdx]

  const resolveImage = (machine) => {
    const key = `${machine.id}:${machine.image}`
    return failedImages[key] ? machine.fallbackImage : machine.image
  }

  const markFailed = (machine) => {
    if (!machine.image || machine.image === machine.fallbackImage) return
    const key = `${machine.id}:${machine.image}`
    setFailedImages((prev) => (prev[key] ? prev : { ...prev, [key]: true }))
  }

  const currentImg = resolveImage(currentMachine)

  const handlePrev = () => {
    setActiveIdx((prev) => (prev <= 0 ? machines.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIdx((prev) => (prev >= machines.length - 1 ? 0 : prev + 1))
  }

  const tabCols =
    machines.length === 1
      ? 'grid-cols-1'
      : machines.length === 2
        ? 'grid-cols-2'
        : machines.length === 3
          ? 'grid-cols-2 sm:grid-cols-3'
          : 'grid-cols-2 sm:grid-cols-4'

  return (
    <section className="relative w-full bg-white py-8 sm:py-10 lg:py-12 border-b border-slate-200/80">
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header - Compact */}
        <div className="max-w-3xl mb-5 sm:mb-6">
          <h2 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-slate-900 tracking-tight leading-tight">
            {titlePrefix}{' '}
            {titleHighlight && <span className="text-[#ea580c]">{titleHighlight}</span>}
          </h2>

          {description && (
            <p className="mt-1.5 text-slate-500 text-xs sm:text-[13.5px] leading-relaxed max-w-2xl">
              {description}
            </p>
          )}
        </div>

        {/* SINGLE SHOWCASE FRAME - Compact Height */}
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-[0_10px_30px_rgba(0,0,0,0.05)] overflow-hidden">
          {/* Main 2-Column Showcase Area */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left: Active Machine Image Frame (Compact Height) */}
            <div className="lg:col-span-7 relative h-[220px] sm:h-[270px] md:h-[310px] lg:h-[340px] bg-slate-950 overflow-hidden">
              {currentImg && (
                <img
                  key={`${currentMachine.id}:${currentImg}`}
                  src={currentImg}
                  alt={currentMachine.name}
                  onError={() => markFailed(currentMachine)}
                  className="w-full h-full object-cover object-center animate-in fade-in zoom-in-95 duration-400"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/20 pointer-events-none" />

              {/* Machine Number Badge */}
              <div className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-slate-950/80 backdrop-blur-md text-white border border-white/20 text-[11px] font-bold tracking-wider">
                MACHINE {pad2(safeIdx + 1)} / {pad2(machines.length)}
              </div>
            </div>

            {/* Right: Active Machine Details & Navigation - Compact */}
            <div className="lg:col-span-5 p-4 sm:p-5 lg:p-6 flex flex-col justify-between bg-white">
              <div>
                {/* Category & Step Header */}
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#ea580c]">
                    {currentMachine.tag}
                  </span>
                  <span className="text-[11px] font-bold text-slate-400">
                    {safeIdx + 1} of {machines.length}
                  </span>
                </div>

                {/* Machine Name */}
                <h3 className="mt-2 text-base sm:text-lg lg:text-[19px] font-bold text-slate-900 tracking-tight leading-snug">
                  {currentMachine.name}
                </h3>

                {/* Detailed Description */}
                {currentMachine.description && (
                  <p className="mt-1.5 text-slate-500 text-xs sm:text-[13px] leading-relaxed line-clamp-3">
                    {currentMachine.description}
                  </p>
                )}

                {/* Clinical Specs List - Compact 2-Column Grid */}
                {currentMachine.specs.length > 0 && (
                  <div className="mt-3.5 pt-3 border-t border-slate-100">
                    <h4 className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                      {isHindi ? 'मुख्य विशेषताएं' : 'Key Specifications'}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {currentMachine.specs.map((spec, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#ea580c] shrink-0" />
                          <span className="truncate">{spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation Controls: Prev / Next Buttons - Compact */}
              {machines.length > 1 && (
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {machines.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setActiveIdx(i)}
                        aria-label={`View machine ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          safeIdx === i ? 'w-6 bg-[#ea580c]' : 'w-2 bg-slate-200 hover:bg-slate-300'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous machine"
                      className="w-8 h-8 rounded-full border border-slate-200 hover:border-[#ea580c] hover:bg-orange-50 text-slate-700 hover:text-[#ea580c] flex items-center justify-center transition-all duration-200 cursor-pointer active:scale-95"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next machine"
                      className="w-8 h-8 rounded-full bg-[#ea580c] hover:bg-[#c2410c] text-white flex items-center justify-center shadow-xs transition-all duration-200 cursor-pointer active:scale-95"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Interactive Thumbnail Selector Tabs - Compact */}
          {machines.length > 1 && (
            <div className={`bg-slate-50/80 border-t border-slate-200/80 p-2 sm:p-2.5 grid ${tabCols} gap-2`}>
              {machines.map((m, i) => {
                const isActive = safeIdx === i
                const thumbImg = resolveImage(m)
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    className={`flex items-center gap-2.5 p-2 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-white border-[#ea580c] shadow-xs ring-1.5 ring-[#ea580c]/20'
                        : 'bg-white/60 border-slate-200/70 hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg overflow-hidden shrink-0 bg-slate-200">
                      {thumbImg && (
                        <img
                          src={thumbImg}
                          alt={m.name}
                          onError={() => markFailed(m)}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-bold text-[#ea580c] uppercase leading-none">
                        {pad2(i + 1)}
                      </div>
                      <div className="text-[11.5px] font-semibold text-slate-800 truncate mt-0.5">
                        {m.tag}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
