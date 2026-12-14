'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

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
  const [openIndex, setOpenIndex] = useState(null)

  if (faqs.length === 0) return null

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <p className='eyebrow'>Need to know</p>
      <h2 className='mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
        Frequently asked questions
      </h2>
      <div className='mt-5 divide-y divide-line border-y border-line'>
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index
          const answerId = `college-faq-answer-${index}`

          return (
            <article key={faq.id || index} className='py-1'>
              <h3>
                <button
                  type='button'
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  className='flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left text-sm font-semibold text-ink transition-colors hover:text-brand sm:text-base'
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-brand transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden
                  />
                </button>
              </h3>
              {isOpen && (
                <div
                  id={answerId}
                  className='pb-4 pr-8 text-sm leading-6 text-muted-foreground'
                >
                  {faq.answer}
                </div>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}
