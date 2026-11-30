import { useEffect, useState } from 'react'
import { ArrowLeft, Plus, RotateCcw, Save } from 'lucide-react'
import { adminSiteApi, assetUrl } from '../../../api'
import AdminLayout from '../components/AdminLayout'
import { Alert, Button, Link, Spinner } from '../components/ui'
import { ImagePicker, LocalizedField, ReorderButtons, Section } from '../components/formParts'
import { FieldGrid } from '../components/RecordListEditor'
import { ADMIN_PATHS } from '../navigation'
import {
  ALL_TESTIMONIAL_PAGE_KEYS,
  BUILT_IN_TESTIMONIALS,
  BUILT_IN_TESTIMONIALS_HEADING,
  TESTIMONIAL_PAGES,
} from '../../site/testimonialPages'

// Keep in sync with MAX_TESTIMONIALS / PAGE_BANNER_MAX_MB in server site module
const MAX_STORIES = 20
const MAX_IMAGE_MB = 5

const STORY_FIELDS = [
  { key: 'name', label: 'Patient name', bilingual: true, required: true, placeholder: 'Sunita Devi' },
  { key: 'location', label: 'City / state', bilingual: true, placeholder: 'Muzaffarpur, Bihar' },
  { key: 'procedure', label: 'Procedure / care', bilingual: true, placeholder: 'Robotic Knee Replacement' },
  { key: 'doctor', label: 'Treating specialist', bilingual: true, placeholder: 'Dr. Tariq Anwar' },
  { key: 'quote', label: 'Short quote (shown on card)', bilingual: true, required: true, as: 'textarea', rows: 2 },
  {
    key: 'fullStory',
    label: 'Full story (shown in popup)',
    bilingual: true,
    as: 'textarea',
    rows: 3,
    hint: 'Optional; the short quote is shown if empty',
  },
]
const LOCALIZED_KEYS = STORY_FIELDS.map((f) => f.key)

function toFormStory(story) {
  const row = {
    _id: story._id || '',
    pages: Array.isArray(story.pages) ? story.pages : ['home'],
    image: { current: story.image || '', file: null, remove: false },
  }
  for (const key of LOCALIZED_KEYS) {
    row[key] = story[key]?.en || ''
    row[`${key}Hi`] = story[key]?.hi || ''
  }
  return row
}

function toPayloadStory(row) {
  const story = { pages: row.pages }
  if (row._id) story._id = row._id
  for (const key of LOCALIZED_KEYS) story[key] = { en: row[key].trim(), hi: row[`${key}Hi`].trim() }
  return story
}

const emptyStory = () => toFormStory({ pages: ['home'] })

function validate(form) {
  const errors = {}
  form.stories.forEach((s, i) => {
    if (!s.name.trim()) errors[`stories.${i}.name`] = 'Enter the patient name in English'
    if (!s.quote.trim()) errors[`stories.${i}.quote`] = 'Enter the quote in English'
  })
  return errors
}

// Server validation details look like { field: 'testimonials.stories.0.quote.en', message }
const serverErrors = (details) =>
  Object.fromEntries(
    (details || []).map(({ field, message }) => {
      const key = String(field).replace(/^testimonials\./, '')
      return [key.startsWith('stories.') ? key.replace(/\.en$/, '').replace(/\.hi$/, 'Hi') : key, message]
    }),
  )

// Admin editor for "Patients' Stories" shown on the home page and selected speciality pages
export default function TestimonialsView({ path }) {
  const [form, setForm] = useState({ title: { en: '', hi: '' }, subtitle: { en: '', hi: '' }, stories: [] })
  const [isCustom, setIsCustom] = useState(false)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState('')
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', message: '' })

  const apply = (settings) => {
    const saved = settings?.testimonials || {}
    const custom = (saved.stories || []).length > 0
    const heading = (key) => ({
      en: saved[key]?.en || (custom ? '' : BUILT_IN_TESTIMONIALS_HEADING[key].en),
      hi: saved[key]?.hi || (custom ? '' : BUILT_IN_TESTIMONIALS_HEADING[key].hi),
    })
    setIsCustom(custom)
    setForm({
      title: heading('title'),
      subtitle: heading('subtitle'),
      stories: (custom ? saved.stories : BUILT_IN_TESTIMONIALS).map(toFormStory),
    })
    setErrors({})
  }

  useEffect(() => {
    let cancelled = false
    adminSiteApi
      .get()
      .then((data) => !cancelled && apply(data))
      .catch((err) => !cancelled && setStatus({ type: 'error', message: err.message }))
      .finally(() => !cancelled && setLoading(false))
    return () => {
      cancelled = true
    }
  }, [])

  const setStories = (update) => setForm((f) => ({ ...f, stories: update(f.stories) }))
  const changeStory = (index, next) => setStories((list) => list.map((s, i) => (i === index ? next : s)))
  const move = (from, to) =>
    setStories((list) => {
      const next = [...list]
      next.splice(to, 0, next.splice(from, 1)[0])
      return next
    })
  const remove = (index) => setStories((list) => list.filter((_, i) => i !== index))

  const togglePage = (index, pageKey) => {
    const story = form.stories[index]
    const has = story.pages.includes(pageKey)
    const pages = has ? story.pages.filter((k) => k !== pageKey) : [...story.pages, pageKey]
    changeStory(index, { ...story, pages })
  }

  const onSave = async (e) => {
    e.preventDefault()
    if (!form.stories.length) {
      return setStatus({ type: 'error', message: 'Add at least one story, or use the built-in section.' })
    }
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length) return setStatus({ type: 'error', message: 'Fix the highlighted fields.' })

    setBusy('save')
    const trim = (v) => ({ en: v.en.trim(), hi: v.hi.trim() })
    let settings
    try {
      settings = await adminSiteApi.saveTestimonials({
        title: trim(form.title),
        subtitle: trim(form.subtitle),
        stories: form.stories.map(toPayloadStory),
      })
    } catch (err) {
      setErrors(serverErrors(err.details))
      setStatus({ type: 'error', message: err.message })
      setBusy('')
      return
    }

    const savedStories = settings.testimonials.stories
    const imageErrors = []
    for (const [i, row] of form.stories.entries()) {
      const id = savedStories[i]?._id
      if (!id) continue
      try {
        if (row.image.file) settings = await adminSiteApi.uploadTestimonialImage(id, row.image.file)
        else if (row.image.remove && row.image.current) settings = await adminSiteApi.removeTestimonialImage(id)
      } catch (err) {
        imageErrors.push(`story ${i + 1}: ${err.message}`)
      }
    }

    apply(settings)
    setStatus(
      imageErrors.length
        ? { type: 'error', message: `Stories saved, but some photos weren't: ${imageErrors.join('; ')}` }
        : { type: 'success', message: 'Saved. Selected pages now show these stories.' },
    )
    setBusy('')
  }

  const onReset = async () => {
    if (!window.confirm('Go back to the built-in stories? Your custom stories and uploaded patient photos will be removed.')) {
      return
    }
    setBusy('reset')
    try {
      apply(await adminSiteApi.saveTestimonials({ title: {}, subtitle: {}, stories: [] }))
      setStatus({ type: 'success', message: 'Pages are back to the built-in stories.' })
    } catch (err) {
      setStatus({ type: 'error', message: err.message })
    } finally {
      setBusy('')
    }
  }

  return (
    <AdminLayout
      path={path}
      title="Patients' Stories"
      actions={
        <Link
          to={ADMIN_PATHS.settings}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Settings</span>
        </Link>
      }
    >
      <div className="mx-auto max-w-5xl space-y-6">
        <Alert type={status.type || 'error'}>{status.message}</Alert>

        {loading ? (
          <Spinner label="Loading stories…" />
        ) : (
          <form onSubmit={onSave} noValidate className="space-y-6">
            <Section
              title="Heading"
              description='Title and intro text shown above the "Patients’ Stories" carousel.'
              actions={
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                    isCustom ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {isCustom ? 'Your stories' : 'Built-in stories'}
                </span>
              }
            >
              <LocalizedField
                label="Section title"
                value={form.title}
                onChange={(lang, v) => setForm((f) => ({ ...f, title: { ...f.title, [lang]: v } }))}
                errorKey="title"
                errors={errors}
                placeholder="Patients’ Stories"
              />
              <LocalizedField
                label="Intro subtitle"
                as="textarea"
                rows={3}
                value={form.subtitle}
                onChange={(lang, v) => setForm((f) => ({ ...f, subtitle: { ...f.subtitle, [lang]: v } }))}
                errorKey="subtitle"
                errors={errors}
              />
            </Section>

            <Section
              title="Stories"
              description="Each review shows on the ticked pages below (Home page is ticked by default). Upload an optional patient photo, or leave blank to show the default avatar icon."
            >
              {form.stories.map((story, i) => (
                <div key={story._id || `new-${i}`} className="space-y-4 rounded-lg border border-slate-200 bg-slate-50/60 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="min-w-0 truncate text-sm font-semibold text-slate-800">
                      Review {i + 1}
                      {story.name && <span className="font-normal text-slate-500"> — {story.name}</span>}
                    </p>
                    <ReorderButtons index={i} count={form.stories.length} onMove={move} onRemove={remove} label={`review ${i + 1}`} />
                  </div>

                  <ImagePicker
                    image={story.image}
                    onChange={(image) => changeStory(i, { ...story, image })}
                    onError={(message) => setStatus({ type: message ? 'error' : '', message })}
                    maxMb={MAX_IMAGE_MB}
                    noun="photo"
                    previewClassName="h-20 w-20 rounded-full border border-slate-200 bg-slate-100 object-cover"
                  />

                  <FieldGrid
                    fields={STORY_FIELDS}
                    value={story}
                    onChange={(next) => changeStory(i, next)}
                    errors={errors}
                    errorPrefix={`stories.${i}`}
                  />

                  <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                    <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-medium text-slate-800">
                        Show on pages <span className="text-xs font-normal text-slate-500">({story.pages.length} selected)</span>
                      </p>
                      <div className="flex items-center gap-2 text-xs">
                        <button
                          type="button"
                          onClick={() => changeStory(i, { ...story, pages: ['home'] })}
                          className="rounded px-2 py-1 font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                        >
                          Home only
                        </button>
                        <button
                          type="button"
                          onClick={() => changeStory(i, { ...story, pages: ALL_TESTIMONIAL_PAGE_KEYS })}
                          className="rounded px-2 py-1 font-medium text-[#003a70] hover:bg-sky-50 cursor-pointer"
                        >
                          All pages
                        </button>
                      </div>
                    </div>

                    <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-4">
                      {TESTIMONIAL_PAGES.map((page) => {
                        const checked = story.pages.includes(page.key)
                        return (
                          <label
                            key={page.key}
                            className={`flex cursor-pointer items-center gap-2 rounded-md border px-2.5 py-2 text-xs font-medium transition-colors ${
                              checked
                                ? 'border-[#0091da]/50 bg-sky-50/70 text-slate-900'
                                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => togglePage(i, page.key)}
                              className="h-3.5 w-3.5 rounded border-slate-300 text-[#003a70] focus:ring-[#0091da]"
                            />
                            <span className="truncate">{page.title}</span>
                          </label>
                        )
                      })}
                    </div>

                    {story.pages.length === 0 && (
                      <p className="mt-2 text-xs text-amber-700">
                        No pages ticked — this review will stay saved but hidden on the website.
                      </p>
                    )}
                  </div>

                  {story.image.current && !story.image.file && !story.image.remove && (
                    <p className="truncate text-xs text-slate-400">Uploaded: {assetUrl(story.image.current)}</p>
                  )}
                </div>
              ))}

              <div>
                <Button
                  variant="secondary"
                  disabled={form.stories.length >= MAX_STORIES}
                  onClick={() => setStories((list) => [...list, emptyStory()])}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" /> Add review
                </Button>
                {form.stories.length >= MAX_STORIES && (
                  <span className="ml-3 text-xs text-slate-500">Up to {MAX_STORIES} reviews.</span>
                )}
              </div>
            </Section>

            <div className="flex flex-wrap justify-end gap-2">
              {isCustom && (
                <Button variant="secondary" loading={busy === 'reset'} disabled={Boolean(busy)} onClick={onReset}>
                  <RotateCcw className="h-4 w-4" aria-hidden="true" /> Use built-in stories
                </Button>
              )}
              <Button type="submit" loading={busy === 'save'} disabled={Boolean(busy)}>
                <Save className="h-4 w-4" aria-hidden="true" /> Save stories
              </Button>
            </div>
          </form>
        )}
      </div>
    </AdminLayout>
  )
}
