import { notFound } from 'next/navigation'
import { getMaterialBrowseNode } from '../action'
import BrowseContent from '../components/BrowseContent'
import {
  buildMaterialMetadata,
  describeMaterials,
  itemListJsonLd,
  learningResourcesJsonLd,
  materialPath,
  structuredDataScript
} from '../seo'

// Free/Premium visibility depends on the signed-in viewer, so these pages are
// rendered per request. Metadata, canonicals and structured data are server
// generated, so search engines still see the full section hierarchy.
export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }) {
  const { path } = await params
  const node = await getMaterialBrowseNode(path)

  if (!node) {
    return {
      title: 'Material section not found',
      robots: { index: false, follow: true }
    }
  }

  const labels = node.breadcrumb
    .slice(1)
    .map((item) => item.title || item.label)
  const suffix = node.counts?.materials
    ? `${node.counts.materials} resources available.`
    : ''

  return buildMaterialMetadata({
    title: `${labels.join(' — ')} Study Materials`,
    description: describeMaterials(labels, suffix),
    path: materialPath(node.breadcrumb)
  })
}

export default async function MaterialBrowsePage({ params }) {
  const { path } = await params
  const node = await getMaterialBrowseNode(path)

  if (!node) notFound()

  const listItems =
    node.kind === 'period' || node.kind === 'resource'
      ? []
      : node.children || []

  return (
    <>
      {listItems.length ? (
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={structuredDataScript(
            itemListJsonLd({
              name: node.breadcrumb[node.breadcrumb.length - 1]?.title,
              items: listItems,
              breadcrumb: node.breadcrumb
            })
          )}
        />
      ) : null}

      {node.materials?.length ? (
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={structuredDataScript(
            learningResourcesJsonLd(node.materials, node.breadcrumb)
          )}
        />
      ) : null}

      <BrowseContent node={node} breadcrumb={node.breadcrumb} />
    </>
  )
}
