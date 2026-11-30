// Field definitions for the profile-page sections of the admin doctor form (see RecordListEditor.jsx)
import { HIGHLIGHT_COLORS, HIGHLIGHT_ICONS, PROFILE_SECTIONS } from '../doctors/profileOptions'

export const HIGHLIGHT_FIELDS = [
  { key: 'label', label: 'Badge text', bilingual: true, required: true, placeholder: 'Mayo Clinic (USA) Trained' },
  { key: 'shortLabel', label: 'Short text on phones', placeholder: 'Mayo Clinic Trained', hint: 'Optional, the badge text is used if empty' },
  { key: 'icon', label: 'Icon', as: 'select', options: HIGHLIGHT_ICONS.map(({ value, label }) => ({ value, label })) },
  { key: 'color', label: 'Colour', as: 'select', options: HIGHLIGHT_COLORS.map(({ value, label }) => ({ value, label })) },
]

export const POSITION_FIELDS = [
  { key: 'role', label: 'Role', bilingual: true, placeholder: 'Senior Consultant – General Surgery' },
  { key: 'organization', label: 'Hospital / organisation', bilingual: true },
  { key: 'period', label: 'Since', bilingual: true, placeholder: '2017 – Present' },
  { key: 'chief', label: 'Head of department', bilingual: true, placeholder: 'Dr. Ejaz Ali', hint: 'Optional, shown as "Chief: …"' },
]

export const EDUCATION_FIELDS = [
  { key: 'degree', label: 'Degree or fellowship', bilingual: true, required: true, placeholder: 'MS (General Surgery)' },
  { key: 'institution', label: 'Institution', bilingual: true },
  { key: 'period', label: 'Years', bilingual: true, placeholder: '2012 – 2017' },
  { key: 'details', label: 'Details', bilingual: true, as: 'textarea', rows: 2 },
]

export const EXPERIENCE_FIELDS = [
  { key: 'role', label: 'Role', bilingual: true, required: true, placeholder: 'Senior Resident – Surgery' },
  { key: 'organization', label: 'Hospital / organisation', bilingual: true },
  { key: 'period', label: 'Years', bilingual: true, placeholder: '2015 – 2018' },
  { key: 'details', label: 'Details', bilingual: true, as: 'textarea', rows: 2 },
]

export const AWARD_FIELDS = [
  { key: 'title', label: 'Award', bilingual: true, required: true },
  { key: 'organization', label: 'Awarded by', bilingual: true },
  { key: 'year', label: 'Year', placeholder: '2025' },
  { key: 'badge', label: 'Badge', placeholder: 'Gold Medal', hint: 'Short tag shown in the corner' },
  { key: 'description', label: 'Description', bilingual: true, as: 'textarea', rows: 2 },
]

export const LICENSURE_FIELDS = [
  { key: 'name', label: 'Licence / certification', bilingual: true, required: true, placeholder: 'Bihar Medical Council Registration' },
  { key: 'authority', label: 'Issued by', bilingual: true },
  { key: 'issued', label: 'Issued', placeholder: 'December 2010' },
  { key: 'badge', label: 'Badge', placeholder: 'Certified' },
]

export const PUBLICATION_FIELDS = [
  { key: 'title', label: 'Title', required: true, full: true },
  { key: 'journal', label: 'Journal', placeholder: 'Annals of Surgical Oncology' },
  { key: 'year', label: 'Year', placeholder: '2018' },
  { key: 'authors', label: 'Authors', full: true, placeholder: 'Ali SM, Pawlik TM, et al.' },
  { key: 'citation', label: 'Citation', full: true, placeholder: 'Annals of Surgical Oncology. 2018;25(1):32–37.', hint: 'Shown instead of the authors when filled' },
  { key: 'tag', label: 'Topic tag', placeholder: 'Colorectal Oncology' },
  { key: 'url', label: 'Link', placeholder: 'https://pubmed.ncbi.nlm.nih.gov/…', hint: 'Optional, makes the title clickable' },
]

export const CONTACT_FIELDS = [
  { key: 'phone', label: 'Direct phone', placeholder: '+91 94314 94555', hint: 'Used by "Call Now" and the OPD desk card' },
  { key: 'email', label: 'Email', placeholder: 'doctor@example.com' },
  { key: 'address', label: 'Clinic address', bilingual: true, hint: 'Empty = the hospital / clinic above' },
]

export const CALLOUT_FIELDS = [
  { key: 'badge', label: 'Badge', bilingual: true, placeholder: 'Helpline' },
  { key: 'heading', label: 'Heading', bilingual: true, placeholder: 'Need to Speak with Our Team?' },
  { key: 'text', label: 'Text', bilingual: true, as: 'textarea', rows: 2, placeholder: 'Call us for appointments, admissions, and ICU care.' },
]

export const SECTION_TITLE_FIELDS = PROFILE_SECTIONS.map((s) => ({
  key: s.key,
  label: `"${s.en}" heading`,
  bilingual: true,
  placeholder: s.en,
}))

// List sections: form key, fields, limits (must match maxItems() in the backend model)
export const PROFILE_LISTS = {
  highlights: { fields: HIGHLIGHT_FIELDS, max: 6 },
  education: { fields: EDUCATION_FIELDS, max: 20 },
  experienceList: { fields: EXPERIENCE_FIELDS, max: 30 },
  awards: { fields: AWARD_FIELDS, max: 30 },
  licensure: { fields: LICENSURE_FIELDS, max: 30 },
  publications: { fields: PUBLICATION_FIELDS, max: 100 },
}

// Single-record sections
export const PROFILE_RECORDS = {
  currentPosition: POSITION_FIELDS,
  contact: CONTACT_FIELDS,
  emergency: CALLOUT_FIELDS,
  sectionTitles: SECTION_TITLE_FIELDS,
}
