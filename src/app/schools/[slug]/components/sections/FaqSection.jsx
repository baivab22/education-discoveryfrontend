'use client'

import { DetailAccordion } from '@/ui/organisms/detail'

export default function FaqSection({ faqs: rawFaqs }) {
  const getSafeFaqs = (data) => {
    if (Array.isArray(data)) return data
    if (typeof data === 'string') {
      try {
        const parsed = JSON.parse(data)
        return Array.isArray(parsed) ? parsed : []
      } catch (error) {
        console.error('Unable to parse school FAQs:', error)
        return []
      }
    }
    return []
  }

  const faqs = getSafeFaqs(rawFaqs)

  if (faqs.length === 0) return null

  const items = faqs.map((faq) => ({
    question: faq.question,
    answer: (
      <p className='text-sm leading-6 text-muted-foreground'>{faq.answer}</p>
    )
  }))

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <p className='eyebrow'>Good to know</p>
      <h2 className='mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
        Frequently asked questions
      </h2>
      <div className='mt-5'>
        <DetailAccordion items={items} idPrefix='school-faqs' />
      </div>
    </section>
  )
}
