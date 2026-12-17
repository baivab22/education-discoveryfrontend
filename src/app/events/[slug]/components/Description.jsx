import HTMLRenderer from '@/ui/HTMLRenderer'
import { DetailSection } from '@/ui/organisms/detail'

const Description = ({ event }) => {
  if (!event?.content) return null

  return (
    <DetailSection eyebrow='Event' title='About This Event'>
      <HTMLRenderer html={event.content} />
    </DetailSection>
  )
}

export default Description
