'use client'

import { ProgressProvider as BProgress } from '@bprogress/next/app'

export default function BProgressProvider({ children }) {
  return (
    <BProgress
      height='3px'
      color='hsl(173 58% 28%)'
      options={{
        showSpinner: false,
        easing: 'ease',
        speed: 420
      }}
      shallowRouting
    >
      {children}
    </BProgress>
  )
}
