// Helpers for the records edited with FieldGrid / RecordListEditor (field definitions are described there)

// Empty record for a list of field definitions (select fields start on their first option)
export function emptyRecord(fields) {
  const row = {}
  for (const f of fields) {
    row[f.key] = f.options ? f.options[0].value : ''
    if (f.bilingual) row[`${f.key}Hi`] = ''
  }
  return row
}

// Copies just the known keys from an API record (missing ones become '')
export function recordToForm(fields, source) {
  const row = emptyRecord(fields)
  for (const key of Object.keys(row)) if (source?.[key] != null) row[key] = String(source[key])
  return row
}

// Trimmed copy of a record; null when the required fields are empty (so blank rows are dropped)
export function recordToPayload(fields, row) {
  const out = {}
  for (const key of Object.keys(emptyRecord(fields))) out[key] = String(row[key] ?? '').trim()
  const required = fields.filter((f) => f.required)
  if (required.length ? required.some((f) => !out[f.key]) : Object.values(out).every((v) => !v)) return null
  return out
}
