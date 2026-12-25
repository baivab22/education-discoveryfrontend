/**
 * School GET-by-slug responses use Sequelize aliases `address` and `contacts`;
 * college-style screens expect `collegeAddress` and `collegeContacts`.
 */
export default function normalizeSchoolDetail(item) {
  if (!item) return item

  const contacts =
    item.collegeContacts?.length > 0
      ? item.collegeContacts
      : Array.isArray(item.contacts)
        ? item.contacts
        : []

  // Normalize program shapes so ProgramSection can render.
  const collegePrograms = Array.isArray(item.collegePrograms)
    ? item.collegePrograms
    : []
  const collegeCourses =
    item.collegeCourses?.length > 0 ? item.collegeCourses : collegePrograms

  // Some responses use `programs` (mapped from schoolBoardStreamPrograms).
  const programs = Array.isArray(item.programs) ? item.programs : []

  return {
    ...item,
    collegeAddress: item.address ?? item.collegeAddress ?? {},
    collegeContacts: contacts,
    collegePrograms,
    collegeCourses,
    programs,
  }
}
