import { useEffect, useState } from 'react'
import { RotateCcw, Upload, X } from 'lucide-react'
import { assetUrl } from '../../../api'
import { Button } from './ui'
import { VIDEO_MAX_MB, VIDEO_TYPES } from '../galleryOptions'

/**
 * One replaceable video: preview, upload (applied on "Upload & publish") and reset.
 * `upload(file)` / `reset()` call the API and return the new settings; `fallbackSrc` plays while nothing is
 * uploaded and `fallbackLabel` names it (e.g. "Built-in video").
 */
export default function VideoUploadCard({ title, description, uploaded, fallbackSrc, fallbackLabel = 'Built-in video', upload, reset, onSaved, onError }) {
  // The chosen file and its local preview URL, until it is uploaded
  const [picked, setPicked] = useState(null)
  const [busy, setBusy] = useState('')
  const file = picked?.file
  const previewUrl = picked?.url || ''

  useEffect(() => () => picked && URL.revokeObjectURL(picked.url), [picked])

  const setFile = (next) => setPicked(next ? { file: next, url: URL.createObjectURL(next) } : null)

  const onPick = (e) => {
    const picked = e.target.files?.[0]
    e.target.value = ''
    if (!picked) return
    if (!VIDEO_TYPES.includes(picked.type)) return onError('The video must be an MP4 or WebM file.')
    if (picked.size > VIDEO_MAX_MB * 1024 * 1024) return onError(`The video must be ${VIDEO_MAX_MB} MB or smaller.`)
    setFile(picked)
  }

  const onUpload = async () => {
    setBusy('upload')
    try {
      const data = await upload(file)
      setFile(null)
      onSaved(data, `${title} updated. The website now plays the new video.`)
    } catch (err) {
      onError(err.message)
    } finally {
      setBusy('')
    }
  }

  const onReset = async () => {
    if (!window.confirm(`Use the ${fallbackLabel.toLowerCase()} for ${title}? The uploaded video will be deleted.`)) return
    setBusy('reset')
    try {
      const data = await reset()
      onSaved(data, `${title} is back to the ${fallbackLabel.toLowerCase()}.`)
    } catch (err) {
      onError(err.message)
    } finally {
      setBusy('')
    }
  }

  const currentSrc = uploaded ? assetUrl(uploaded) : fallbackSrc

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-slate-900">{title}</h2>
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
            uploaded ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
          }`}
        >
          {uploaded ? 'Uploaded video' : fallbackLabel}
        </span>
      </div>

      <video
        key={previewUrl || currentSrc}
        src={previewUrl || currentSrc}
        controls
        muted
        playsInline
        preload="metadata"
        className="mt-4 aspect-video w-full rounded-lg border border-slate-200 bg-black object-cover"
      />

      {file ? (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-sky-50 px-4 py-3">
          <p className="min-w-0 text-sm text-slate-700">
            <span className="font-medium">{file.name}</span> ({(file.size / 1024 / 1024).toFixed(1)} MB) — preview above.
            {busy === 'upload' && ' Uploading… this can take a few minutes.'}
          </p>
          <div className="flex gap-2">
            <Button variant="ghost" disabled={Boolean(busy)} onClick={() => setFile(null)}>
              <X className="h-4 w-4" aria-hidden="true" /> Cancel
            </Button>
            <Button loading={busy === 'upload'} onClick={onUpload}>
              <Upload className="h-4 w-4" aria-hidden="true" /> Upload & publish
            </Button>
          </div>
        </div>
      ) : (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-500">MP4 or WebM, up to {VIDEO_MAX_MB} MB. Smaller files load faster for visitors.</p>
          <div className="flex gap-2">
            {uploaded && (
              <Button variant="secondary" loading={busy === 'reset'} onClick={onReset}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> Use {fallbackLabel.toLowerCase()}
              </Button>
            )}
            <label
              className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#003a70] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#002b54] focus-within:ring-2 focus-within:ring-[#0091da] focus-within:ring-offset-2 ${
                busy ? 'pointer-events-none opacity-60' : ''
              }`}
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              {uploaded ? 'Replace video' : 'Upload new video'}
              <input type="file" accept={VIDEO_TYPES.join(',')} onChange={onPick} className="sr-only" />
            </label>
          </div>
        </div>
      )}
    </section>
  )
}
