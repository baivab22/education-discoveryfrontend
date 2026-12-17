'use client'

import React, { useState, useRef, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/app/lib/utils'

export function ThemeSelect({
  options = [],
  value = '',
  onChange,
  placeholder = 'Select...',
  icon: Icon,
  className = '',
  triggerClassName = '',
  dropdownClassName = '',
  compact = false
}) {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef(null)

  const selected = options.find((o) => o.value === value)
  const displayLabel = selected?.label || placeholder

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (opt) => {
    onChange(opt.value)
    setIsOpen(false)
  }

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      <button
        type='button'
        onClick={() => setIsOpen((open) => !open)}
        className={cn(
          'flex items-center gap-2 rounded-xl border border-line bg-card font-semibold text-ink shadow-card transition-all hover:border-brand/40 hover:shadow-md',
          compact
            ? 'w-full justify-between px-3 py-1.5 text-xs'
            : 'h-[42px] px-3 text-xs sm:px-4',
          isOpen && 'border-brand ring-2 ring-brand/10',
          triggerClassName
        )}
      >
        <span className='flex min-w-0 items-center gap-2'>
          {Icon ? <Icon className='h-4 w-4 shrink-0' aria-hidden /> : null}
          <span
            className={cn('truncate', !selected && 'text-muted-foreground')}
          >
            {displayLabel}
          </span>
        </span>
        <ChevronDown
          className={cn(
            'h-3.5 w-3.5 shrink-0 transition-transform duration-200',
            isOpen && 'rotate-180'
          )}
          aria-hidden
        />
      </button>

      {isOpen ? (
        <div
          className={cn(
            'absolute z-50 mt-1.5 overflow-hidden rounded-xl border border-line bg-card shadow-card',
            compact ? 'w-full' : 'right-0 min-w-[200px]',
            dropdownClassName
          )}
        >
          <div className='thin-scrollbar max-h-60 overflow-y-auto py-1'>
            {options.length === 0 ? (
              <div className='px-4 py-3 text-center text-xs italic text-muted-foreground'>
                No options
              </div>
            ) : (
              options.map((opt) => (
                <button
                  key={opt.value}
                  type='button'
                  onClick={() => handleSelect(opt)}
                  className={cn(
                    'flex w-full items-center gap-2 px-4 py-2.5 text-left text-xs font-semibold transition-colors',
                    opt.value === value
                      ? 'bg-brand/5 text-brand'
                      : 'text-muted-foreground hover:bg-sand hover:text-brand'
                  )}
                >
                  {opt.icon ? (
                    <span className='shrink-0'>{opt.icon}</span>
                  ) : null}
                  <span className='truncate'>{opt.label}</span>
                  {opt.value === value ? (
                    <span className='ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-brand' />
                  ) : null}
                </button>
              ))
            )}
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default ThemeSelect
