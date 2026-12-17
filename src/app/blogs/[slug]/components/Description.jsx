import HTMLRenderer from '@/ui/HTMLRenderer'
import { DetailSection } from '@/ui/organisms/detail'

const Description = ({ blog }) => {
  if (!blog?.content) return null

  return (
    <DetailSection eyebrow='Article' title='Description & Overview'>
      <HTMLRenderer html={blog.content} />
    </DetailSection>
  )
}

export default Description
