import { Plus } from 'lucide-react'
import { Button, Field } from './ui'
import { ReorderButtons } from './formParts'
import { emptyRecord } from './recordForm'

/**
 * Field definitions shared by FieldGrid and RecordListEditor:
 *   { key, label, bilingual?, as?: 'textarea' | 'select', rows?, options?: [{ value, label }],
 *     placeholder?, hint?, required?, full?: boolean (spans both columns) }
 * A bilingual field edits `key` (English) and `${key}Hi` (Hindi, optional) side by side.
 */

// A form grid editing one record, e.g. the doctor's contact details
export function FieldGrid({ fields, value, onChange, errors = {}, errorPrefix, idLabel = '' }) {
  const set = (key, text) => onChange({ ...value, [key]: text })
  const error = (key) => errors[`${errorPrefix}.${key}`]

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {fields.map((f) => {
        const common = { as: f.as, rows: f.rows, placeholder: f.placeholder }
        const label = `${idLabel}${f.label}`
        if (f.bilingual) {
          return (
            <div key={f.key} className="grid gap-4 sm:col-span-2 sm:grid-cols-2">
              <Field
                {...common}
                label={`${label} (English)${f.required ? ' *' : ''}`}
                value={value[f.key] ?? ''}
                onChange={(e) => set(f.key, e.target.value)}
                error={error(f.key)}
                hint={f.hint}
              />
              <Field
                as={f.as}
                rows={f.rows}
                lang="hi"
                label={`${label} (हिन्दी)`}
                value={value[`${f.key}Hi`] ?? ''}
                onChange={(e) => set(`${f.key}Hi`, e.target.value)}
                error={error(`${f.key}Hi`)}
                hint="Optional, English is shown if empty"
              />
            </div>
          )
        }
        return (
          <Field
            key={f.key}
            {...common}
            className={f.full ? 'sm:col-span-2' : undefined}
            label={`${label}${f.required ? ' *' : ''}`}
            value={value[f.key] ?? ''}
            onChange={(e) => set(f.key, e.target.value)}
            error={error(f.key)}
            hint={f.hint}
          >
            {f.options?.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Field>
        )
      })}
    </div>
  )
}

// Repeatable, reorderable records (education, awards, publications …), each edited with a FieldGrid.
// Server errors are looked up by their MongoDB path, e.g. `awards.2.title`.
export function RecordListEditor({ fields, items, onChange, itemLabel, addLabel, emptyText, max, errors, errorKey, summary }) {
  const move = (from, to) => {
    const next = [...items]
    const [row] = next.splice(from, 1)
    next.splice(to, 0, row)
    onChange(next)
  }

  return (
    <div className="space-y-3">
      {items.length === 0 && emptyText && <p className="text-sm text-slate-500">{emptyText}</p>}
      {items.map((row, index) => (
        <div key={index} className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="min-w-0 truncate text-sm font-semibold text-slate-800">
              {itemLabel} {index + 1}
              {summary?.(row) && <span className="font-normal text-slate-500"> — {summary(row)}</span>}
            </p>
            <ReorderButtons
              index={index}
              count={items.length}
              onMove={move}
              onRemove={(i) => onChange(items.filter((_, j) => j !== i))}
              label={`${itemLabel.toLowerCase()} ${index + 1}`}
            />
          </div>
          <FieldGrid
            fields={fields}
            value={row}
            onChange={(next) => onChange(items.map((r, i) => (i === index ? next : r)))}
            errors={errors}
            errorPrefix={`${errorKey}.${index}`}
          />
        </div>
      ))}
      {(!max || items.length < max) && (
        <Button variant="secondary" size="sm" onClick={() => onChange([...items, emptyRecord(fields)])}>
          <Plus className="h-4 w-4" aria-hidden="true" /> {addLabel}
        </Button>
      )}
    </div>
  )
}
