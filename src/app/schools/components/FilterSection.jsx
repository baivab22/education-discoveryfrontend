'use client'

import React, { useState, useEffect, useMemo } from 'react'
import { Search } from 'lucide-react'
import { debounce } from 'lodash'

const FilterSection = React.memo(function FilterSection({
  title,
  inputField,
  options,
  selectedValues,
  onCheckboxChange,
  defaultValue,
  onSearchChange,
  isLoading
}) {
  const [localSearch, setLocalSearch] = useState(defaultValue || '')

  const debouncedSearch = useMemo(
    () => debounce((val) => onSearchChange(inputField, val), 300),
    [onSearchChange, inputField]
  )

  const handleInputChange = (e) => {
    const val = e.target.value
    setLocalSearch(val)
    debouncedSearch(val)
  }

  // Update local search if default value changes externally (e.g. Clear All)
  useEffect(() => {
    setLocalSearch(defaultValue || '')
  }, [defaultValue])

  return (
    <div className='border-b border-line pb-5'>
      <h3 className='mb-3 text-sm font-semibold text-ink'>{title}</h3>
      <div className='relative mb-3 flex items-center'>
        <Search
          className='absolute left-3 h-3.5 w-3.5 text-muted-foreground'
          aria-hidden
        />
        <input
          type='text'
          value={localSearch}
          onChange={handleInputChange}
          placeholder={`Search ${title.toLowerCase()}…`}
          className='w-full rounded-lg border border-line bg-background py-2.5 pl-9 pr-3 text-sm text-ink outline-none transition-colors placeholder:text-muted-foreground focus:border-brand focus:ring-2 focus:ring-brand/15'
        />
        {isLoading && (
          <div className='absolute right-3'>
            <div className='h-3.5 w-3.5 animate-spin rounded-full border-2 border-line border-t-brand'></div>
          </div>
        )}
      </div>
      <div className='thin-scrollbar mt-1 max-h-40 space-y-2 overflow-y-auto pr-2'>
        {isLoading ? (
          <div className='flex h-full items-center justify-center py-4'>
            <div className='h-4 w-4 animate-spin rounded-full border-2 border-line border-t-brand'></div>
          </div>
        ) : options.length === 0 ? (
          <div className='py-4 text-sm text-muted-foreground'>
            No matches found
          </div>
        ) : (
          options.map((opt, idx) => (
            <label
              key={idx}
              className='group flex cursor-pointer items-center gap-2.5'
            >
              <input
                type='checkbox'
                checked={selectedValues.includes(opt.id || opt.name)}
                onChange={() => onCheckboxChange(opt.id || opt.name)}
                className='h-3.5 w-3.5 cursor-pointer rounded-none border-line accent-brand'
              />
              <span className='text-sm font-medium text-ink/80 transition-colors group-hover:text-ink'>
                {opt.name}
              </span>
            </label>
          ))
        )}
      </div>
    </div>
  )
})

export default FilterSection
