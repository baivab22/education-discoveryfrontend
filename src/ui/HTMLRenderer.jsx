'use client'

import React from 'react'
import he from 'he'
import { cn } from '@/app/lib/utils'

/**
 * Reusable HTML renderer with consistent, token-driven typography.
 * Decodes entities and wraps tables in a scrollable container.
 */
const HTMLRenderer = ({ html, className, processTables = true }) => {
  if (!html) return null

  const processContent = (inputHtml) => {
    let processedHtml = he.decode(inputHtml)

    if (processTables) {
      processedHtml = processedHtml.replace(
        /<table([^>]*)>([\s\S]*?)<\/table>/g,
        '<div class="table-wrapper"><table$1>$2</table></div>'
      )
    }

    return processedHtml
  }

  return (
    <div
      dangerouslySetInnerHTML={{ __html: processContent(html) }}
      className={cn(
        'max-w-none text-[15px] leading-7 text-muted-foreground',
        '[&_p]:mb-4 [&_p]:last:mb-0',
        '[&_h1]:mt-8 [&_h1]:mb-4 [&_h1]:font-display [&_h1]:text-2xl [&_h1]:font-semibold [&_h1]:text-ink',
        '[&_h2]:mt-8 [&_h2]:mb-4 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink',
        '[&_h3]:mt-6 [&_h3]:mb-3 [&_h3]:font-display [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-ink',
        '[&_h4]:mt-4 [&_h4]:mb-2 [&_h4]:font-display [&_h4]:text-base [&_h4]:font-semibold [&_h4]:text-ink',
        '[&_ul]:my-5 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6',
        '[&_ol]:my-5 [&_ol]:list-decimal [&_ol]:space-y-1.5 [&_ol]:pl-6',
        '[&_li]:pl-1 [&_li>ul]:my-2 [&_li>ol]:my-2',
        '[&_a]:font-semibold [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-4 [&_a]:decoration-brand/30 [&_a]:transition-colors [&_a:hover]:decoration-brand',
        '[&_img]:my-8 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-xl [&_img]:shadow-card',
        '[&_iframe]:my-8 [&_iframe]:aspect-video [&_iframe]:w-full [&_iframe]:rounded-xl [&_iframe]:border-0 [&_iframe]:shadow-card',
        '[&_.table-wrapper]:my-6 [&_.table-wrapper]:overflow-x-auto [&_.table-wrapper]:rounded-xl [&_.table-wrapper]:border [&_.table-wrapper]:border-line',
        '[&_table]:min-w-full [&_table]:border-collapse [&_table]:bg-card',
        '[&_th]:border-b [&_th]:border-line [&_th]:bg-sand [&_th]:px-4 [&_th]:py-3.5 [&_th]:text-left [&_th]:text-xs [&_th]:font-bold [&_th]:uppercase [&_th]:tracking-wider [&_th]:text-ink',
        '[&_td]:border-b [&_td]:border-line/70 [&_td]:px-4 [&_td]:py-3.5 [&_td]:text-sm [&_td]:text-muted-foreground',
        '[&_tr:last-child_td]:border-b-0 [&_tr:hover]:bg-sand/50 [&_tr]:transition-colors',
        '[&_blockquote]:my-7 [&_blockquote]:rounded-r-xl [&_blockquote]:border-l-4 [&_blockquote]:border-brand [&_blockquote]:bg-sand/60 [&_blockquote]:py-2 [&_blockquote]:pl-6 [&_blockquote]:text-ink',
        '[&_code]:rounded [&_code]:bg-sand [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-sm [&_code]:text-brand',
        className
      )}
    />
  )
}

export default HTMLRenderer
