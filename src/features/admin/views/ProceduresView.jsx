import { useEffect, useState } from 'react'
import { ArrowLeft, Plus, RotateCcw, Save } from 'lucide-react'
import { adminSiteApi, assetUrl } from '../../../api'
import AdminLayout from '../components/AdminLayout'
import { Alert, Button, Field, Link, Spinner } from '../components/ui'
import { ImagePicker, LocalizedField, ReorderButtons, Section } from '../components/formParts'
import { FieldGrid } from '../components/RecordListEditor'
import { ADMIN_PATHS } from '../navigation'
import { BUILT_IN_PROCEDURES, PROCEDURE_PRESET_IMAGES, presetImage } from '../../home/procedureCards'
import enHome from '../../../i18n/locales/en/home/data.json'
import hiHome from '../../../i18n/locales/hi/home/data.json'

// Keep in sync with MAX_PROCEDURE_CARDS / the image limit in the server's site module
const MAX_CARDS = 9
const MAX_IMAGE_MB = 5
const LINK_PATTERN = /^(\/(?!\/)|#|https?:\/\/)\S*$/i

const BUILT_IN_HEADING = {
  title: { en: enHome.whyChoose.title, hi: hiHome.whyChoose?.title || '' },
  subtitle: { en: enHome.whyChoose.subtitle, hi: hiHome.whyChoose?.subtitle || '' },
}

const TEXT_FIELDS = [
  { key: 'title', label: 'Title', bilingual: true, required: true, placeholder: 'Laparoscopic Surgery' },
  { key: 'subtitle', label: 'Subtitle', bilingual: true, placeholder: 'Minimally Invasive Precision Procedures' },
  { key: 'description', label: 'Text shown on hover', bilingual: true, as: 'textarea', rows: 2 },
]
const LOCALIZED_KEYS = TEXT_FIELDS.map((f) => f.key)

// API card ({ title: { en, hi } … }) -> form card ({ title, titleHi … } + image picker state)
function toFormCard(card) {
  const row = { _id: card._id || '', preset: card.preset || '', href: card.href || '' }
  for (const key of LOCALIZED_KEYS) {
    row[key] = card[key]?.en || ''
    row[`${key}Hi`] = card[key]?.hi || ''
  }
  row.image = { current: card.image || '', file: null, remove: false }
  return row
}

function toPayloadCard(row) {
  const card = { preset: row.preset, href: row.href.trim() }
  if (row._id) card._id = row._id
  for (const key of LOCALIZED_KEYS) card[key] = { en: row[key].trim(), hi: row[`${key}Hi`].trim() }
  return card
}

const emptyCard = () => toFormCard({})

function validate(form) {
  const errors = {}
  form.cards.forEach((c, i) => {
    if (!c.title.trim()) errors[`cards.${i}.title`] = 'Enter the title in English'
    if (c.href.trim() && !LINK_PATTERN.test(c.href.trim())) errors[`cards.${i}.href`] = 'Use a page path like /speciality/hernia, or a full https:// link'
  })
  return errors
}

// Server validation details look like { field: 'procedures.cards.0.title.en', message }
const serverErrors = (details) =>
  Object.fromEntries(
    (details || []).map(({ field, message }) => {
      const key = String(field).replace(/^procedures\./, '')
      // Card text fields are edited flat (title / titleHi); the heading keeps title.en / title.hi
      return [key.startsWith('cards.') ? key.replace(/\.en$/, '').replace(/\.hi$/, 'Hi') : key, message]
    }),
  )

// Home page "Advanced Surgical Procedures" section
export default function ProceduresView({ path }) {
  const [form, setForm] = useState({ title: { en: '', hi: '' }, subtitle: { en: '', hi: '' }, cards: [] })
  const [isCustom, setIsCustom] = useState(false)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState('')
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', message: '' })

  const apply = (settings) => {
    const saved = settings?.procedures || {}
    const custom = (saved.cards || []).length > 0
    const heading = (key) => ({
      en: saved[key]?.en || (custom ? '' : BUILT_IN_HEADING[key].en),
      hi: saved[key]?.hi || (custom ? '' : BUILT_IN_HEADING[key].hi),
    })
    setIsCustom(custom)
    setForm({
      title: heading('title'),
      subtitle: heading('subtitle'),
      cards: (custom ? saved.cards : BUILT_IN_PROCEDURES).map(toFormCard),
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

  const setCards = (update) => setForm((f) => ({ ...f, cards: update(f.cards) }))
  const changeCard = (index, next) => setCards((cards) => cards.map((c, i) => (i === index ? next : c)))
  const move = (from, to) =>
    setCards((cards) => {
      const next = [...cards]
      next.splice(to, 0, next.splice(from, 1)[0])
      return next
    })
  const remove = (index) => setCards((cards) => cards.filter((_, i) => i !== index))

  const onSave = async (e) => {
    e.preventDefault()
    if (!form.cards.length) return setStatus({ type: 'error', message: 'Add at least one card, or use the built-in section.' })
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length) return setStatus({ type: 'error', message: 'Fix the highlighted fields.' })

    setBusy('save')
    const trim = (v) => ({ en: v.en.trim(), hi: v.hi.trim() })
    let settings
    try {
      settings = await adminSiteApi.saveProcedures({
        title: trim(form.title),
        subtitle: trim(form.subtitle),
        cards: form.cards.map(toPayloadCard),
      })
    } catch (err) {
      setErrors(serverErrors(err.details))
      setStatus({ type: 'error', message: err.message })
      setBusy('')
      return
    }

    // The cards are saved (new ones now have ids, in the same order); now apply each card's image change
    const savedCards = settings.procedures.cards
    const imageErrors = []
    for (const [i, row] of form.cards.entries()) {
      const id = savedCards[i]?._id
      try {
        if (row.image.file) settings = await adminSiteApi.uploadProcedureImage(id, row.image.file)
        else if (row.image.remove && row.image.current) settings = await adminSiteApi.removeProcedureImage(id)
      } catch (err) {
        imageErrors.push(`card ${i + 1}: ${err.message}`)
      }
    }

    apply(settings)
    setStatus(
      imageErrors.length
        ? { type: 'error', message: `Cards saved, but some images weren't: ${imageErrors.join('; ')}` }
        : { type: 'success', message: 'Saved. The home page now shows these cards.' },
    )
    setBusy('')
  }

  const onReset = async () => {
    if (!window.confirm('Go back to the built-in section? Your cards and their uploaded images will be removed.')) return
    setBusy('reset')
    try {
      apply(await adminSiteApi.saveProcedures({ title: {}, subtitle: {}, cards: [] }))
      setStatus({ type: 'success', message: 'The home page is back to the built-in section.' })
    } catch (err) {
      setStatus({ type: 'error', message: err.message })
    } finally {
      setBusy('')
    }
  }

  return (
    <AdminLayout
      path={path}
      title="Home procedures"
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
      <div className="mx-auto max-w-4xl space-y-6">
        <Alert type={status.type || 'error'}>{status.message}</Alert>

        {loading ? (
          <Spinner label="Loading section…" />
        ) : (
          <form onSubmit={onSave} noValidate className="space-y-6">
            <Section
              title="Heading"
              description='The text block in the first cell of the "Advanced Surgical Procedures" grid on the home page.'
              actions={
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                    isCustom ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {isCustom ? 'Your section' : 'Built-in section'}
                </span>
              }
            >
              <LocalizedField
                label="Heading"
                value={form.title}
                onChange={(lang, v) => setForm((f) => ({ ...f, title: { ...f.title, [lang]: v } }))}
                errorKey="title"
                errors={errors}
                placeholder="Advanced Surgical Procedures"
              />
              <LocalizedField
                label="Intro text"
                as="textarea"
                rows={3}
                value={form.subtitle}
                onChange={(lang, v) => setForm((f) => ({ ...f, subtitle: { ...f.subtitle, [lang]: v } }))}
                errorKey="subtitle"
                errors={errors}
              />
            </Section>

            <Section
              title="Cards"
              description="Shown after the heading, in this order (3 per row on large screens). Each card links to a page when clicked."
            >
              {form.cards.map((card, i) => (
                <div key={card._id || `new-${i}`} className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <p className="min-w-0 truncate text-sm font-semibold text-slate-800">
                      Card {i + 1}
                      {card.title && <span className="font-normal text-slate-500"> — {card.title}</span>}
                    </p>
                    <ReorderButtons index={i} count={form.cards.length} onMove={move} onRemove={remove} label={`card ${i + 1}`} />
                  </div>

                  <div className="space-y-4">
                    <ImagePicker
                      image={card.image}
                      onChange={(image) => changeCard(i, { ...card, image })}
                      onError={(message) => setStatus({ type: message ? 'error' : '', message })}
                      maxMb={MAX_IMAGE_MB}
                      noun="image"
                      placeholder={presetImage(card.preset) || undefined}
                      previewClassName="h-28 w-44 rounded-lg border border-slate-200 bg-slate-100 object-cover"
                    />
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        as="select"
                        label="Built-in image"
                        value={card.preset}
                        onChange={(e) => changeCard(i, { ...card, preset: e.target.value })}
                        hint="Used while no image is uploaded"
                      >
                        <option value="">None (plain blue background)</option>
                        {Object.entries(PROCEDURE_PRESET_IMAGES).map(([key, { label }]) => (
                          <option key={key} value={key}>
                            {label}
                          </option>
                        ))}
                      </Field>
                      <Field
                        label="Link"
                        value={card.href}
                        onChange={(e) => changeCard(i, { ...card, href: e.target.value })}
                        error={errors[`cards.${i}.href`]}
                        placeholder="/speciality/laparoscopic"
                        hint="A page path on this website, or a full https:// link"
                      />
                    </div>
                    <FieldGrid
                      fields={TEXT_FIELDS}
                      value={card}
                      onChange={(next) => changeCard(i, next)}
                      errors={errors}
                      errorPrefix={`cards.${i}`}
                    />
                  </div>
                  {card.image.current && !card.image.file && !card.image.remove && (
                    <p className="mt-2 truncate text-xs text-slate-400">Uploaded: {assetUrl(card.image.current)}</p>
                  )}
                </div>
              ))}

              <div>
                <Button variant="secondary" disabled={form.cards.length >= MAX_CARDS} onClick={() => setCards((cards) => [...cards, emptyCard()])}>
                  <Plus className="h-4 w-4" aria-hidden="true" /> Add card
                </Button>
                {form.cards.length >= MAX_CARDS && <span className="ml-3 text-xs text-slate-500">Up to {MAX_CARDS} cards.</span>}
              </div>
            </Section>

            <div className="flex flex-wrap justify-end gap-2">
              {isCustom && (
                <Button variant="secondary" loading={busy === 'reset'} disabled={Boolean(busy)} onClick={onReset}>
                  <RotateCcw className="h-4 w-4" aria-hidden="true" /> Use built-in section
                </Button>
              )}
              <Button type="submit" loading={busy === 'save'} disabled={Boolean(busy)}>
                <Save className="h-4 w-4" aria-hidden="true" /> Save section
              </Button>
            </div>
          </form>
        )}
      </div>
    </AdminLayout>
  )
}
