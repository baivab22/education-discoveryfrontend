'use client'

import { DetailAccordion, DetailSection } from '@/ui/organisms/detail'

const getSafeFaqs = (data) => {
  if (Array.isArray(data)) return data
  if (typeof data === 'string') {
    try {
      const parsed = JSON.parse(data)
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  }
  return []
}

export default function FaqSection({ faqs: rawFaqs }) {
  const faqs = getSafeFaqs(rawFaqs)
  if (faqs.length === 0) return null

  return (
    <DetailSection eyebrow='Need to know' title='Frequently asked questions'>
      <DetailAccordion items={faqs} idPrefix='college-faq' />
    </DetailSection>
  )
}
