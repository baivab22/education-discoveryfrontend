import { getMaterialBrowseTree } from './action'
import MaterialFinder from './MaterialFinder'
import {
  buildMaterialMetadata,
  describeMaterials,
  itemListJsonLd,
  structuredDataScript
} from './seo'

// The hub is server-rendered on request so counts are always current.
// Crawlers still receive complete, indexable HTML.
export const dynamic = 'force-dynamic'

const breadcrumb = [{ title: 'Study materials', slug: '' }]

export async function generateMetadata() {
  return buildMaterialMetadata({
    title: 'Study Materials, Notes & Syllabus by Level and Course',
    description: describeMaterials([]),
    path: '/materials'
  })
}

export default async function MaterialsPage() {
  const tree = await getMaterialBrowseTree()

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={structuredDataScript(
          itemListJsonLd({ name: 'Academic levels', items: tree, breadcrumb })
        )}
      />
      <MaterialFinder tree={tree} />
    </>
  )
}
