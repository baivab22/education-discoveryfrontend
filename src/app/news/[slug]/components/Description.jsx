import HTMLRenderer from '@/ui/HTMLRenderer'
import { DetailSection } from '@/ui/organisms/detail'

const Description = ({ news }) => {
  const hasSummary = !!news?.description
  const hasContent = !!news?.content

  if (!hasSummary && !hasContent) return null

  return (
    <DetailSection eyebrow='News update' title='Full story'>
      {hasSummary ? (
        <div className={hasContent ? 'mb-6 border-b border-line pb-6' : ''}>
          <HTMLRenderer html={news.description} />
        </div>
      ) : null}
      {hasContent ? <HTMLRenderer html={news.content} /> : null}
    </DetailSection>
  )
}

export default Description
