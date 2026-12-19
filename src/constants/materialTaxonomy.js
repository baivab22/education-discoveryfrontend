// Shared vocabulary for the material library. The backend uses the same keys
// and slugs (see backend/src/utils/materialTaxonomy.js) so the dashboard form,
// the student tabs and the API always agree.

export const STANDARD_PERIODS = [
  ...Array.from({ length: 10 }, (_, index) => `Semester ${index + 1}`),
  ...Array.from({ length: 6 }, (_, index) => `Year ${index + 1}`),
  'General'
]

// The seven categories students browse. These render as horizontal tabs.
export const RESOURCE_TABS = [
  { value: 'CHAPTERS', slug: 'chapters', label: 'Chapters' },
  { value: 'SYLLABUS', slug: 'syllabus', label: 'Syllabus' },
  { value: 'QUESTION_BANKS', slug: 'question-banks', label: 'Question Banks' },
  { value: 'QUESTIONS', slug: 'questions', label: 'Questions' },
  { value: 'TEXT_BOOK', slug: 'text-book', label: 'Text Book' },
  { value: 'PRACTICAL', slug: 'practical', label: 'Practical' },
  { value: 'VIVA', slug: 'viva', label: 'Viva' }
]

// Shape used by the dashboard <select> and by react-hook-form defaults.
export const RESOURCE_TYPES = RESOURCE_TABS.map(({ value, label }) => ({
  value,
  label
}))

export const RESOURCE_LABELS = Object.fromEntries(
  RESOURCE_TABS.map((type) => [type.value, type.label])
)

// Older rows still carry the previous vocabulary. Map them onto the new
// categories so nothing disappears from the library.
const LEGACY_TYPES = {
  NOTES: 'CHAPTERS',
  QUESTION_PAPER: 'QUESTION_BANKS',
  SOLUTION: 'QUESTIONS',
  TEXTBOOK: 'TEXT_BOOK',
  OTHER: 'CHAPTERS',
  notes: 'CHAPTERS',
  'question-papers': 'QUESTION_BANKS',
  'question papers': 'QUESTION_BANKS',
  'question bank': 'QUESTION_BANKS',
  solutions: 'QUESTIONS',
  solution: 'QUESTIONS',
  textbooks: 'TEXT_BOOK',
  textbook: 'TEXT_BOOK',
  'other resources': 'CHAPTERS',
  other: 'CHAPTERS'
}

const BY_KEY = Object.fromEntries(
  RESOURCE_TABS.map((type) => [type.value, type.value])
)
const BY_SLUG = Object.fromEntries(
  RESOURCE_TABS.map((type) => [type.slug.toLowerCase(), type.value])
)
const BY_LABEL = Object.fromEntries(
  RESOURCE_TABS.map((type) => [type.label.toLowerCase(), type.value])
)

export const normalizeResourceType = (value, material = {}) => {
  const raw = String(value ?? '').trim()
  if (BY_KEY[raw]) return BY_KEY[raw]

  const lower = raw.toLowerCase()
  if (
    LEGACY_TYPES[raw] ||
    LEGACY_TYPES[lower] ||
    LEGACY_TYPES[raw.toUpperCase()]
  ) {
    return (
      LEGACY_TYPES[raw] ||
      LEGACY_TYPES[lower] ||
      LEGACY_TYPES[raw.toUpperCase()]
    )
  }
  if (BY_SLUG[lower]) return BY_SLUG[lower]

  const label = String(material?.resource_label || '')
    .trim()
    .toLowerCase()
  if (BY_LABEL[label]) return BY_LABEL[label]
  if (LEGACY_TYPES[label]) return LEGACY_TYPES[label]

  return 'CHAPTERS'
}

export const normalizePeriod = (period) =>
  String(period || 'General')
    .trim()
    .replace(/\s+/g, ' ')

export const resourceLabel = (type, material) =>
  RESOURCE_LABELS[normalizeResourceType(type, material)] || 'Chapters'
