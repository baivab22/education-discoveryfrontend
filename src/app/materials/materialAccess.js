// Every study material is open to every visitor. The old premium / membership
// gate was removed from the student experience, so there is no lock state left
// to resolve — `isMaterialLocked` is kept only so older call sites keep working.
export const isMaterialLocked = () => false

// Resolves the URL that can actually be opened for a material.
export const getMaterialFileUrl = (material) =>
  material?.file_url || material?.file || ''

const isAbsoluteUrl = (value) => /^https?:\/\//i.test(value)

// Prefer the direct file URL when the API gave us a complete one. Anything else
// (a relative upload path, or a file the API keeps to itself) is opened through
// the backend open endpoint, which redirects straight to the file.
export const getMaterialOpenUrl = (material) => {
  const direct = getMaterialFileUrl(material)
  if (isAbsoluteUrl(direct)) return direct

  if (!material?.id) return ''
  const baseUrl = process.env.baseUrl || ''
  return `${baseUrl}/materials/${material.id}/file`
}
