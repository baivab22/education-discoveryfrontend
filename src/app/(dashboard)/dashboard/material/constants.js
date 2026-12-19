// Kept as a thin re-export so the material dashboard can keep importing from
// ./constants while the vocabulary lives in one shared place.
export {
  STANDARD_PERIODS,
  RESOURCE_TABS,
  RESOURCE_TYPES,
  RESOURCE_LABELS,
  normalizePeriod,
  normalizeResourceType,
  resourceLabel
} from '@/constants/materialTaxonomy'
