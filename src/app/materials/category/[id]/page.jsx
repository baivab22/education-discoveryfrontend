import { notFound, permanentRedirect } from 'next/navigation'
import { getMaterialBrowseTree } from '../../action'

// Old numeric category URLs are kept alive with a permanent redirect to the
// canonical slug path. This preserves backlinks while consolidating SEO signals
// onto the new level → course → period URLs.
const findCategoryPath = (nodes, id, parents = []) => {
  for (const node of nodes || []) {
    if (String(node.id) === String(id)) return [...parents, node.slug]
    const nested = findCategoryPath(node.children || [], id, [
      ...parents,
      node.slug
    ])
    if (nested) return nested
  }
  return null
}

export default async function LegacyMaterialCategoryPage({ params }) {
  const { id } = await params

  if (id === 'unlisted') {
    permanentRedirect('/materials/unlisted')
  }

  const tree = await getMaterialBrowseTree()
  const path = findCategoryPath(tree, id)

  if (!path) notFound()

  permanentRedirect(`/materials/${path.join('/')}`)
}
