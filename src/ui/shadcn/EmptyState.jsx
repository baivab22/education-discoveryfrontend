'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { PackageOpen } from 'lucide-react'

const EmptyState = ({
  icon: Icon = PackageOpen,
  title = 'No results found',
  description = "We couldn't find what you're looking for. Please try adjusting your filters or search terms.",
  action,
  className = ''
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`flex min-h-[360px] flex-col items-center justify-center border border-dashed border-line bg-card p-8 text-center md:p-14 ${className}`}
    >
      <div className='mb-5 flex h-14 w-14 items-center justify-center border border-line bg-sand text-brand'>
        {React.isValidElement(Icon) ? (
          Icon
        ) : (
          <Icon size={26} strokeWidth={1.5} />
        )}
      </div>

      <h3 className='font-display text-[26px] leading-tight tracking-[-0.025em] text-ink md:text-[30px]'>
        {title}
      </h3>

      <p className='mx-auto mt-2 max-w-sm text-[13px] leading-relaxed text-muted-foreground'>
        {description}
      </p>

      {action && (
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={action.onClick}
          className='btn btn-primary mt-6'
        >
          {action.label}
        </motion.button>
      )}
    </motion.div>
  )
}

export default EmptyState
