import { useEffect, useState } from 'react'
import { ArrowLeft, Eye, EyeOff, Plus, RotateCcw, Save, SlidersHorizontal } from 'lucide-react'
import { adminSiteApi, assetUrl } from '../../../api'
import AdminLayout from '../components/AdminLayout'
import { Alert, Button, Field, Link, Spinner } from '../components/ui'
import { ImagePicker, LocalizedField, LocalizedListEditor, ReorderButtons, Section } from '../components/formParts'
import { FieldGrid } from '../components/RecordListEditor'
import { ADMIN_PATHS } from '../navigation'
import {
  EQUIPMENT_PRESET_IMAGES,
  SPECIALITY_EQUIPMENT_CONFIG,
  SPECIALITY_EQUIPMENT_PAGES,
  equipmentPresetImage,
  hiddenEquipmentPages,
  hiddenPagesField,
} from '../../site/specialityEquipment'

// Keep in sync with MAX_EQUIPMENT_MACHINES / MAX_EQUIPMENT_SPECS / PAGE_BANNER_MAX_MB in server site module
const MAX_MACHINES = 8
const MAX_SPECS = 8
const MAX_IMAGE_MB = 5

const PAGE_TABS = [SPECIALITY_EQUIPMENT_CONFIG.default, ...SPECIALITY_EQUIPMENT_PAGES]

const MACHINE_FIELDS = [
  { key: 'tag', label: 'Tag / tab label', bilingual: true, required: true, placeholder: 'Surgical Suite' },
  { key: 'name', label: 'Machine name', bilingual: true, required: true, placeholder: 'Modular Specialized Operating Suite' },
  { key: 'description', label: 'Description', bilingual: true, as: 'textarea', rows: 2 },
]
const LOCALIZED_KEYS = MACHINE_FIELDS.map((f) => f.key)

function toFormMachine(machine, { keepOwnImage = true } = {}) {
  const row = { _id: keepOwnImage ? machine._id || '' : '', preset: machine.preset || '' }
  for (const key of LOCALIZED_KEYS) {
    row[key] = machine[key]?.en || ''
    row[`${key}Hi`] = machine[key]?.hi || ''
  }
  row.specs = (machine.specs || []).map((s) => ({ en: s?.en || '', hi: s?.hi || '' }))
  row.image = { current: keepOwnImage ? machine.image || '' : '', file: null, remove: false }
  return row
}

function toPayloadMachine(row) {
  const machine = {
    preset: row.preset,
    specs: row.specs
      .map((s) => ({ en: s.en.trim(), hi: s.hi.trim() }))
      .filter((s) => s.en || s.hi),
  }
  if (row._id) machine._id = row._id
  for (const key of LOCALIZED_KEYS) machine[key] = { en: row[key].trim(), hi: row[`${key}Hi`].trim() }
  return machine
}

const emptyMachine = () => toFormMachine({ specs: [{ en: '', hi: '' }] })

function buildFormState(settings, key) {
  const builtIn = SPECIALITY_EQUIPMENT_CONFIG[key] || SPECIALITY_EQUIPMENT_CONFIG.default
  const savedPage = settings?.specialityEquipment?.[key] || {}
  const savedDefault = settings?.specialityEquipment?.default || {}
  const isDefaultKey = key === 'default'

  const hasCustomMachines = (savedPage.machines || []).length > 0
  const inheritsDefault = !isDefaultKey && !builtIn.ownBuiltInMachines && !hasCustomMachines && (savedDefault.machines || []).length > 0
  const activeMachines = hasCustomMachines
    ? savedPage.machines
    : inheritsDefault
      ? savedDefault.machines
      : builtIn.machines

  const heading = (field) => ({
    en: savedPage[field]?.en || builtIn[field]?.en || '',
    hi: savedPage[field]?.hi || builtIn[field]?.hi || '',
  })

  return {
    titlePrefix: heading('titlePrefix'),
    titleHighlight: heading('titleHighlight'),
    description: heading('description'),
    customizeMachines: isDefaultKey || hasCustomMachines,
    machines: activeMachines.map((m) => toFormMachine(m, { keepOwnImage: hasCustomMachines })),
    inheritedMachines: activeMachines,
    inheritsDefault,
    hasCustomMachines,
  }
}

function getPageBadge(settings, page) {
  const saved = settings?.specialityEquipment?.[page.key]
  const hidden = hiddenEquipmentPages(settings)
  if (page.key !== 'default' && (hidden.includes('all') || hidden.includes(page.key))) {
    return { label: 'Hidden', tone: 'bg-amber-50 text-amber-700' }
  }
  // The default entry has no heading; its description only stores the hidden pages
  const hasHeading = page.key !== 'default' && Boolean(
    saved?.titlePrefix?.en ||
      saved?.titlePrefix?.hi ||
      saved?.titleHighlight?.en ||
      saved?.titleHighlight?.hi ||
      saved?.description?.en ||
      saved?.description?.hi,
  )
  const hasMachines = (saved?.machines || []).length > 0
  if (hasHeading || hasMachines) return { label: 'Custom', tone: 'bg-emerald-50 text-emerald-700' }

  const hasDefaultMachines = (settings?.specialityEquipment?.default?.machines || []).length > 0
  if (page.key !== 'default' && !page.ownBuiltInMachines && hasDefaultMachines) {
    return { label: 'Default', tone: 'bg-sky-50 text-sky-700' }
  }
  return { label: 'Built-in', tone: 'bg-slate-100 text-slate-600' }
}

function validate(form) {
  const errors = {}
  if (!form.customizeMachines) return errors
  form.machines.forEach((m, i) => {
    if (!m.tag.trim()) errors[`machines.${i}.tag`] = 'Enter the tag in English'
    if (!m.name.trim()) errors[`machines.${i}.name`] = 'Enter the machine name in English'
    m.specs.forEach((s, j) => {
      if (s.hi.trim() && !s.en.trim()) {
        errors[`machines.${i}.specs.${j}`] = `Specification ${j + 1}: enter English text when Hindi is filled`
      }
    })
  })
  return errors
}

// Server validation details look like { field: 'specialityEquipment.urology.machines.0.tag.en', message }
function serverErrors(details, key) {
  const prefix = new RegExp(`^specialityEquipment\\.${key}\\.`)
  return Object.fromEntries(
    (details || []).map(({ field, message }) => {
      const stripped = String(field).replace(prefix, '')
      if (/^machines\.\d+\.specs\.\d+\.(en|hi)$/.test(stripped)) {
        return [stripped.replace(/\.(en|hi)$/, ''), message]
      }
      return [stripped.startsWith('machines.') ? stripped.replace(/\.en$/, '').replace(/\.hi$/, 'Hi') : stripped, message]
    }),
  )
}

function MachinePreviewList({ machines }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {machines.map((m, i) => {
        const thumb = m.image ? assetUrl(m.image) : equipmentPresetImage(m.preset)
        return (
          <div key={m._id || m.id || i} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-3">
            {thumb ? (
              <img src={thumb} alt="" className="h-14 w-20 shrink-0 rounded-md border border-slate-200 bg-slate-100 object-cover" />
            ) : (
              <div className="h-14 w-20 shrink-0 rounded-md border border-slate-200 bg-slate-200" />
            )}
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#ea580c]">
                {String(i + 1).padStart(2, '0')} · {m.tag?.en || 'Machine'}
              </p>
              <p className="truncate text-sm font-semibold text-slate-900">{m.name?.en}</p>
              <p className="text-xs text-slate-500">{(m.specs || []).length} specifications</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default function SpecialityEquipmentView({ path }) {
  const [settings, setSettings] = useState(null)
  const [selectedKey, setSelectedKey] = useState('default')
  const [form, setForm] = useState(() => buildFormState(null, 'default'))
  const [dirty, setDirty] = useState(false)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState('')
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', message: '' })

  const apply = (nextSettings, key = selectedKey) => {
    setSettings(nextSettings)
    setForm(buildFormState(nextSettings, key))
    setDirty(false)
    setErrors({})
  }

  useEffect(() => {
    let cancelled = false
    adminSiteApi
      .get()
      .then((data) => !cancelled && apply(data, 'default'))
      .catch((err) => !cancelled && setStatus({ type: 'error', message: err.message }))
      .finally(() => !cancelled && setLoading(false))
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const selectPage = (key) => {
    if (key === selectedKey || busy) return
    if (dirty && !window.confirm('Discard your unsaved changes on this page?')) return
    setSelectedKey(key)
    setForm(buildFormState(settings, key))
    setDirty(false)
    setErrors({})
    setStatus({ type: '', message: '' })
  }

  const updateForm = (updater) => {
    setDirty(true)
    setForm((prev) => (typeof updater === 'function' ? updater(prev) : { ...prev, ...updater }))
  }

  const setMachines = (update) => updateForm((f) => ({ ...f, machines: update(f.machines) }))
  const changeMachine = (index, next) => setMachines((list) => list.map((m, i) => (i === index ? next : m)))
  const move = (from, to) =>
    setMachines((list) => {
      const next = [...list]
      next.splice(to, 0, next.splice(from, 1)[0])
      return next
    })
  const remove = (index) => setMachines((list) => list.filter((_, i) => i !== index))

  const startCustomizingMachines = () => {
    updateForm((f) => ({
      ...f,
      customizeMachines: true,
      machines: f.inheritedMachines.map((m) => toFormMachine(m, { keepOwnImage: false })),
    }))
  }

  const revertCustomMachines = () => {
    const builtIn = SPECIALITY_EQUIPMENT_CONFIG[selectedKey]
    const savedDefault = settings?.specialityEquipment?.default || {}
    const useDefault = !builtIn.ownBuiltInMachines && (savedDefault.machines || []).length > 0
    const nextInherited = useDefault ? savedDefault.machines : builtIn.machines
    updateForm((f) => ({
      ...f,
      customizeMachines: false,
      machines: nextInherited.map((m) => toFormMachine(m, { keepOwnImage: false })),
      inheritedMachines: nextInherited,
      inheritsDefault: useDefault,
    }))
  }

  const currentConfig = SPECIALITY_EQUIPMENT_CONFIG[selectedKey]
  const isDefaultKey = selectedKey === 'default'
  const currentBadge = getPageBadge(settings, currentConfig)
  const savedSection = settings?.specialityEquipment?.[selectedKey]
  const hiddenPages = hiddenEquipmentPages(settings)
  const hiddenEverywhere = hiddenPages.includes('all')
  const hiddenOnPage = hiddenPages.includes(selectedKey)
  // Not read from the badge, which shows "Hidden" instead of "Custom" for hidden pages
  const isCustomSaved =
    (savedSection?.machines || []).length > 0 ||
    (!isDefaultKey &&
      ['titlePrefix', 'titleHighlight', 'description'].some((f) => savedSection?.[f]?.en || savedSection?.[f]?.hi))

  // Hides or shows the section on `page` (a page key, or 'all'). Re-sends the saved default entry,
  // so unsaved edits in the form are neither published nor lost.
  const toggleHidden = async (page) => {
    const saved = settings?.specialityEquipment?.default || {}
    const hide = !hiddenPages.includes(page)
    const nextHidden = hide ? [...hiddenPages, page] : hiddenPages.filter((p) => p !== page)
    setBusy(`hide-${page}`)
    setStatus({ type: '', message: '' })
    try {
      const nextSettings = await adminSiteApi.saveSpecialityEquipment('default', {
        titlePrefix: {},
        titleHighlight: {},
        description: hiddenPagesField(nextHidden),
        machines: (saved.machines || []).map((m) => toPayloadMachine(toFormMachine(m))),
      })
      if (hiddenEquipmentPages(nextSettings).includes(page) !== hide) {
        throw new Error('The server did not save the hide setting.')
      }
      setSettings(nextSettings)
      const where = page === 'all' ? 'all speciality pages' : SPECIALITY_EQUIPMENT_CONFIG[page].title
      setStatus({ type: 'success', message: `Equipment section is now ${hide ? 'hidden on' : 'visible on'} ${where}.` })
    } catch (err) {
      setStatus({ type: 'error', message: err.message })
    } finally {
      setBusy('')
    }
  }

  const onSave = async (e) => {
    e.preventDefault()
    if (form.customizeMachines && !form.machines.length) {
      return setStatus({ type: 'error', message: 'Add at least one machine, or reset to the built-in equipment.' })
    }
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length) return setStatus({ type: 'error', message: 'Fix the highlighted fields.' })

    setBusy('save')
    const trim = (v) => ({ en: v.en.trim(), hi: v.hi.trim() })
    let nextSettings
    try {
      nextSettings = await adminSiteApi.saveSpecialityEquipment(selectedKey, {
        titlePrefix: isDefaultKey ? {} : trim(form.titlePrefix),
        titleHighlight: isDefaultKey ? {} : trim(form.titleHighlight),
        description: isDefaultKey ? hiddenPagesField(hiddenPages) : trim(form.description),
        machines: form.customizeMachines ? form.machines.map(toPayloadMachine) : [],
      })
    } catch (err) {
      setErrors(serverErrors(err.details, selectedKey))
      setStatus({ type: 'error', message: err.message })
      setBusy('')
      return
    }

    // Apply image uploads/removals now that new machines have saved MongoDB ids
    const imageErrors = []
    if (form.customizeMachines) {
      const savedMachines = nextSettings.specialityEquipment?.[selectedKey]?.machines || []
      for (const [i, row] of form.machines.entries()) {
        const id = savedMachines[i]?._id
        if (!id) continue
        try {
          if (row.image.file) nextSettings = await adminSiteApi.uploadSpecialityEquipmentImage(selectedKey, id, row.image.file)
          else if (row.image.remove && row.image.current) {
            nextSettings = await adminSiteApi.removeSpecialityEquipmentImage(selectedKey, id)
          }
        } catch (err) {
          imageErrors.push(`machine ${i + 1}: ${err.message}`)
        }
      }
    }

    apply(nextSettings, selectedKey)
    setStatus(
      imageErrors.length
        ? { type: 'error', message: `Equipment saved, but some images weren't: ${imageErrors.join('; ')}` }
        : {
            type: 'success',
            message: isDefaultKey
              ? 'Default equipment saved. Pages using shared equipment now show these machines.'
              : `Saved. ${currentConfig.title} now shows these updates.`,
          },
    )
    setBusy('')
  }

  const onReset = async () => {
    const prompt = isDefaultKey
      ? 'Reset default equipment to the built-in machines? Uploaded default machine images will be removed.'
      : `Reset ${currentConfig.title} back to the ${form.inheritsDefault ? 'shared default / built-in' : 'built-in'} section? Its custom heading and uploaded machine images will be removed.`
    if (!window.confirm(prompt)) return

    setBusy('reset')
    try {
      const nextSettings = await adminSiteApi.saveSpecialityEquipment(selectedKey, {
        titlePrefix: {},
        titleHighlight: {},
        description: isDefaultKey ? hiddenPagesField(hiddenPages) : {},
        machines: [],
      })
      apply(nextSettings, selectedKey)
      setStatus({
        type: 'success',
        message: isDefaultKey
          ? 'Default equipment is back to the built-in machines.'
          : `${currentConfig.title} is back to the default / built-in section.`,
      })
    } catch (err) {
      setStatus({ type: 'error', message: err.message })
    } finally {
      setBusy('')
    }
  }

  const specErrorsFor = (machineIdx) =>
    Object.entries(errors)
      .filter(([k]) => k.startsWith(`machines.${machineIdx}.specs.`))
      .map(([, msg]) => msg)

  return (
    <AdminLayout
      path={path}
      title="Speciality equipment"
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
        <p className="text-sm text-slate-500">
          Edit the &ldquo;Advanced Technology &amp; Equipment We Use&rdquo; section on speciality pages. Use{' '}
          <strong>Default (shared equipment)</strong> to update machines across standard speciality pages at once, or pick any page below
          to customize its own heading and equipment.
        </p>

        <Alert type={status.type || 'error'}>{status.message}</Alert>

        {loading ? (
          <Spinner label="Loading equipment settings…" />
        ) : (
          <>
            <Section
              title="Show on website"
              description={
                hiddenEverywhere
                  ? 'The equipment section is hidden on all speciality pages.'
                  : 'Hide the equipment section on all pages here, or choose a page below to hide only that one.'
              }
              actions={
                <Button
                  variant="secondary"
                  size="sm"
                  loading={busy === 'hide-all'}
                  disabled={Boolean(busy)}
                  onClick={() => toggleHidden('all')}
                >
                  {hiddenEverywhere ? <Eye className="h-3.5 w-3.5" aria-hidden="true" /> : <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />}
                  {hiddenEverywhere ? 'Unhide on all pages' : 'Hide on all pages'}
                </Button>
              }
            >
              {!isDefaultKey && (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm text-slate-600">
                    {currentConfig.title}:{' '}
                    <strong>{hiddenEverywhere ? 'Hidden (all pages are hidden)' : hiddenOnPage ? 'Hidden' : 'Visible'}</strong>
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    loading={busy === `hide-${selectedKey}`}
                    disabled={Boolean(busy) || hiddenEverywhere}
                    onClick={() => toggleHidden(selectedKey)}
                  >
                    {hiddenOnPage ? <Eye className="h-3.5 w-3.5" aria-hidden="true" /> : <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />}
                    {hiddenOnPage ? 'Unhide on this page' : 'Hide on this page'}
                  </Button>
                </div>
              )}
            </Section>

            <Section title="Choose page" description="Select Default for shared machines, or pick a specific speciality page.">
              <div className="flex flex-wrap gap-2">
                {PAGE_TABS.map((page) => {
                  const active = page.key === selectedKey
                  const badge = getPageBadge(settings, page)
                  return (
                    <button
                      key={page.key}
                      type="button"
                      onClick={() => selectPage(page.key)}
                      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? 'border-[#003a70] bg-[#003a70] text-white shadow-xs'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span>{page.key === 'default' ? 'Default (shared)' : page.title}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          active ? 'bg-white/20 text-white' : badge.tone
                        }`}
                      >
                        {badge.label}
                      </span>
                    </button>
                  )
                })}
              </div>
            </Section>

            <form onSubmit={onSave} noValidate className="space-y-6">
              {!isDefaultKey && (
                <Section
                  title={`${currentConfig.title} — Section heading`}
                  description='The heading (with orange highlight) and intro paragraph above the equipment showcase.'
                  actions={
                    <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${currentBadge.tone}`}>
                      {currentBadge.label}
                    </span>
                  }
                >
                  <LocalizedField
                    label="Title prefix"
                    value={form.titlePrefix}
                    onChange={(lang, v) => updateForm((f) => ({ ...f, titlePrefix: { ...f.titlePrefix, [lang]: v } }))}
                    errorKey="titlePrefix"
                    errors={errors}
                    placeholder="Advanced Technology &"
                  />
                  <LocalizedField
                    label="Title highlight (orange)"
                    value={form.titleHighlight}
                    onChange={(lang, v) => updateForm((f) => ({ ...f, titleHighlight: { ...f.titleHighlight, [lang]: v } }))}
                    errorKey="titleHighlight"
                    errors={errors}
                    placeholder="Equipment We Use"
                  />
                  <LocalizedField
                    label="Intro description"
                    as="textarea"
                    rows={3}
                    value={form.description}
                    onChange={(lang, v) => updateForm((f) => ({ ...f, description: { ...f.description, [lang]: v } }))}
                    errorKey="description"
                    errors={errors}
                  />
                </Section>
              )}

              <Section
                title={isDefaultKey ? 'Shared machines' : 'Equipment We Use — Machines'}
                description={
                  isDefaultKey
                    ? 'Shown on every speciality page that has no custom machines (Laparoscopic and Robotic Surgery keep their own built-in machines until edited directly).'
                    : form.customizeMachines
                      ? 'Machines shown in the showcase carousel and bottom tabs for this page.'
                      : form.inheritsDefault
                        ? 'Currently showing the shared Default machines. You can edit Default above, or customize machines specifically for this page.'
                        : 'Currently showing this page’s built-in machines. Customize below to replace or edit them for this page.'
                }
                actions={
                  !isDefaultKey &&
                  (form.customizeMachines ? (
                    <Button variant="secondary" size="sm" onClick={revertCustomMachines}>
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      {form.inheritsDefault ? 'Use shared Default machines' : 'Use built-in machines'}
                    </Button>
                  ) : (
                    <Button variant="secondary" size="sm" onClick={startCustomizingMachines}>
                      <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                      Customize machines for {currentConfig.title}
                    </Button>
                  ))
                }
              >
                {!form.customizeMachines ? (
                  <MachinePreviewList machines={form.inheritedMachines} />
                ) : (
                  <>
                    {form.machines.map((machine, i) => {
                      const machineSpecErrors = specErrorsFor(i)
                      return (
                        <div key={machine._id || `new-${i}`} className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-4">
                          <div className="flex items-center justify-between gap-3">
                            <p className="min-w-0 truncate text-sm font-semibold text-slate-800">
                              Machine {String(i + 1).padStart(2, '0')}
                              {machine.name && <span className="font-normal text-slate-500"> — {machine.name}</span>}
                            </p>
                            <ReorderButtons
                              index={i}
                              count={form.machines.length}
                              onMove={move}
                              onRemove={remove}
                              label={`machine ${i + 1}`}
                            />
                          </div>

                          <ImagePicker
                            image={machine.image}
                            onChange={(image) => changeMachine(i, { ...machine, image })}
                            onError={(message) => setStatus({ type: message ? 'error' : '', message })}
                            maxMb={MAX_IMAGE_MB}
                            noun="image"
                            placeholder={equipmentPresetImage(machine.preset) || undefined}
                            previewClassName="h-28 w-44 rounded-lg border border-slate-200 bg-slate-100 object-cover"
                          />

                          <Field
                            as="select"
                            label="Built-in image"
                            value={machine.preset}
                            onChange={(e) => changeMachine(i, { ...machine, preset: e.target.value })}
                            hint="Used while no custom image is uploaded"
                          >
                            <option value="">None (dark background until image uploaded)</option>
                            {Object.entries(EQUIPMENT_PRESET_IMAGES).map(([presetKey, { label }]) => (
                              <option key={presetKey} value={presetKey}>
                                {label}
                              </option>
                            ))}
                          </Field>

                          <FieldGrid
                            fields={MACHINE_FIELDS}
                            value={machine}
                            onChange={(next) => changeMachine(i, next)}
                            errors={errors}
                            errorPrefix={`machines.${i}`}
                          />

                          <div className="space-y-2 pt-1">
                            <p className="text-sm font-medium text-slate-700">Key specifications</p>
                            <LocalizedListEditor
                              items={machine.specs}
                              onChange={(specs) => changeMachine(i, { ...machine, specs })}
                              itemLabel="Specification"
                              addLabel="Add specification"
                              emptyText="No specifications added yet."
                              placeholder="4K Ultra-HD Optical Towers"
                              max={MAX_SPECS}
                            />
                            {machineSpecErrors.map((msg, errIdx) => (
                              <p key={errIdx} className="text-xs text-red-600">
                                {msg}
                              </p>
                            ))}
                          </div>

                          {machine.image.current && !machine.image.file && !machine.image.remove && (
                            <p className="truncate text-xs text-slate-400">Uploaded: {assetUrl(machine.image.current)}</p>
                          )}
                        </div>
                      )
                    })}

                    <div>
                      <Button
                        variant="secondary"
                        disabled={form.machines.length >= MAX_MACHINES}
                        onClick={() => setMachines((list) => [...list, emptyMachine()])}
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" /> Add machine
                      </Button>
                      {form.machines.length >= MAX_MACHINES && (
                        <span className="ml-3 text-xs text-slate-500">Up to {MAX_MACHINES} machines.</span>
                      )}
                    </div>
                  </>
                )}
              </Section>

              <div className="flex flex-wrap justify-end gap-2">
                {isCustomSaved && (
                  <Button variant="secondary" loading={busy === 'reset'} disabled={Boolean(busy)} onClick={onReset}>
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    {isDefaultKey ? 'Use built-in machines' : 'Reset page to built-in'}
                  </Button>
                )}
                <Button type="submit" loading={busy === 'save'} disabled={Boolean(busy)}>
                  <Save className="h-4 w-4" aria-hidden="true" /> Save section
                </Button>
              </div>
            </form>
          </>
        )}
      </div>
    </AdminLayout>
  )
}
