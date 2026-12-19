// Shared vocabulary for the material library. The backend normalizes values
// with the same labels (see materialTaxonomy.js), so keeping them here makes
// the dashboard filters and the public study-materials page agree.
export const STANDARD_PERIODS = [
  ...Array.from({ length: 10 }, (_, index) => `Semester ${index + 1}`),
  ...Array.from({ length: 6 }, (_, index) => `Year ${index + 1}`),
  'General'
]

export const RESOURCE_TYPES = [
  { value: 'NOTES', label: 'Notes' },
  { value: 'SYLLABUS', label: 'Syllabus' },
  { value: 'QUESTION_PAPER', label: 'Question paper' },
  { value: 'SOLUTION', label: 'Solution' },
  { value: 'TEXTBOOK', label: 'Textbook' },
  { value: 'OTHER', label: 'Other' }
]

export const RESOURCE_LABELS = Object.fromEntries(
  RESOURCE_TYPES.map((type) => [type.value, type.label])
)

export const normalizePeriod = (period) =>
  String(period || 'General')
    .trim()
    .replace(/\s+/g, ' ')

export const resourceLabel = (type) =>
  RESOURCE_LABELS[type] || String(type || 'Resource').replaceAll('_', ' ')
