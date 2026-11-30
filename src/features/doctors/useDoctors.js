import { useEffect, useState } from 'react'
import { assetUrl, doctorsApi } from '../../api'
import placeholderPhoto from '../../assets/doctor-placeholder.svg'

// Every page that shows doctors reads them from the backend (managed in /master).
// One request per page load, shared by all sections that use this hook.
let doctorsPromise = null

function loadDoctors() {
  if (!doctorsPromise) {
    doctorsPromise = doctorsApi
      .list()
      .then((list) => (Array.isArray(list) ? list : []))
      .catch((err) => {
        doctorsPromise = null // allow a retry on the next mount
        throw err
      })
  }
  return doctorsPromise
}

export function useDoctors() {
  const [state, setState] = useState({ doctors: [], loading: true, error: '' })

  useEffect(() => {
    let cancelled = false
    loadDoctors()
      .then((doctors) => !cancelled && setState({ doctors, loading: false, error: '' }))
      .catch((err) => {
        if (!cancelled) setState({ doctors: [], loading: false, error: err.message })
      })
    return () => {
      cancelled = true
    }
  }, [])

  return state
}

const pick = (field, isHindi) => {
  if (!field) return ''
  if (typeof field === 'string') return field
  if (isHindi && field.hi) return field.hi
  return field.en || field.hi || ''
}

export function doctorPhoto(doctor) {
  return doctor?.photo ? assetUrl(doctor.photo) : placeholderPhoto
}

export function formatExperience(years, isHindi) {
  if (!years) return ''
  return isHindi ? `${years}+ वर्ष` : `${years}+ Years`
}

// Doctor matching a profile URL id: current slug, an old slug kept in `aliasSlugs`, or the Mongo id
export function findDoctorBySlug(doctors, slug) {
  const wanted = String(slug || '').trim().toLowerCase()
  if (!wanted || !doctors) return null
  return (
    doctors.find((d) => d.slug === wanted || String(d._id || '').toLowerCase() === wanted) ||
    doctors.find((d) => d.aliasSlugs?.includes(wanted)) ||
    null
  )
}

// Flat, single-language shape used by the doctor cards and the booking form
export function toDoctorCard(doctor, isHindi) {
  if (!doctor) return null
  return {
    id: doctor.slug || doctor._id,
    name: pick(doctor.name, isHindi),
    photo: doctorPhoto(doctor),
    specialty: pick(doctor.specialty, isHindi),
    subSpecialty: pick(doctor.subSpecialty, isHindi),
    department: pick(doctor.department, isHindi),
    departmentId: doctor.category,
    specialtyTags: doctor.specialtyTags || [],
    degrees: pick(doctor.degrees, isHindi),
    experience: formatExperience(doctor.experienceYears, isHindi),
    gender: doctor.gender === 'female' ? (isHindi ? 'महिला' : 'Female') : isHindi ? 'पुरुष' : 'Male',
    timing: pick(doctor.timing, isHindi),
    bio: pick(doctor.bio, isHindi),
  }
}

// Blog posts store the author doctor's id; name, role and photo come from the doctor record.
// Returns null when that doctor doesn't exist or is hidden.
export function findBlogAuthor(doctors, authorDoctorId, isHindi) {
  const doctor = findDoctorBySlug(doctors, authorDoctorId)
  if (!doctor) return null
  return {
    id: doctor.slug || doctor._id,
    name: pick(doctor.name, isHindi),
    role: pick(doctor.specialty, isHindi),
    photo: doctorPhoto(doctor),
  }
}

// Objects such as `contact` count as filled when any of their fields has text
const hasText = (obj) => Boolean(obj) && Object.values(obj).some((v) => typeof v === 'string' && v.trim())

// Old education rows only had { degree, institution }; strings are fine, rows without a degree are dropped
const list = (rows, requiredKey) => (Array.isArray(rows) ? rows.filter((r) => r && r[requiredKey]) : [])

// Bilingual shape used by the doctor profile page. Every section comes from the admin panel; empty
// sections are null / [] and hidden by the page.
export function toDoctorProfile(doctor) {
  if (!doctor) return null
  return {
    id: doctor.slug || doctor._id,
    mongoId: doctor._id,
    name: pick(doctor.name, false),
    nameHi: pick(doctor.name, true),
    regNo: doctor.regNo || '',
    photo: doctorPhoto(doctor),
    degrees: pick(doctor.degrees, false),
    degreesHi: pick(doctor.degrees, true),
    specialty: pick(doctor.specialty, false),
    specialtyHi: pick(doctor.specialty, true),
    subSpecialty: pick(doctor.subSpecialty, false),
    subSpecialtyHi: pick(doctor.subSpecialty, true),
    department: pick(doctor.department, false),
    departmentHi: pick(doctor.department, true),
    experience: formatExperience(doctor.experienceYears, false),
    experienceHi: formatExperience(doctor.experienceYears, true),
    languages: doctor.languages || '',
    timing: pick(doctor.timing, false),
    timingHi: pick(doctor.timing, true),
    hospital: pick(doctor.hospital, false),
    hospitalHi: pick(doctor.hospital, true),
    aboutEn: pick(doctor.about, false) || pick(doctor.bio, false),
    aboutHi: pick(doctor.about, true) || pick(doctor.bio, true),
    specializations: list(doctor.specializations, 'en'),
    highlights: list(doctor.highlights, 'label'),
    education: list(doctor.education, 'degree'),
    experienceList: list(doctor.experienceList, 'role'),
    awards: list(doctor.awards, 'title'),
    licensure: list(doctor.licensure, 'name'),
    publications: list(doctor.publications, 'title'),
    currentPosition: doctor.currentPosition?.role ? doctor.currentPosition : null,
    contact: hasText(doctor.contact) ? doctor.contact : null,
    emergency: hasText(doctor.emergency) ? doctor.emergency : null,
    sectionTitles: doctor.sectionTitles || {},
  }
}
