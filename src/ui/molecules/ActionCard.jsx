'use client'

import { cn } from '@/lib/utils'

/**
 * Reusable action card for login prompts, success messages and status states.
 */
const ActionCard = ({
  icon,
  title,
  subtitle,
  description,
  children,
  className,
  variant = 'default',
  headerClassName
}) => {
  if (variant === 'centered') {
    return (
      <div
        className={cn(
          'w-full max-w-2xl rounded-2xl border border-line bg-card px-8 py-12 text-center shadow-card transition-all animate-in fade-in zoom-in duration-500',
          className
        )}
      >
        <div className='flex flex-col items-center justify-center'>
          {icon ? (
            <div className='mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-brand/10 text-brand'>
              <div className='h-10 w-10'>{icon}</div>
            </div>
          ) : null}
          <h2 className='mb-2 font-display text-2xl font-semibold text-ink sm:text-3xl'>
            {title}
          </h2>
          {description ? (
            <div className='mx-auto mb-8 max-w-md text-base text-muted-foreground'>
              {description}
            </div>
          ) : null}
          <div className='flex flex-col items-center justify-center gap-4 sm:flex-row'>
            {children}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-card text-center shadow-card',
        className
      )}
    >
      <div
        className={cn(
          'relative mb-6 overflow-hidden bg-brand-sheen p-8 text-paper',
          headerClassName
        )}
      >
        <div className='relative z-10'>
          <div className='mb-2 flex items-center justify-center gap-3'>
            {icon ? <div className='h-8 w-8'>{icon}</div> : null}
            <h2 className='font-display text-2xl font-semibold sm:text-3xl'>
              {title}
            </h2>
          </div>
          {subtitle ? <p className='text-paper/80'>{subtitle}</p> : null}
        </div>
        {icon ? (
          <div className='absolute -bottom-8 -right-8 opacity-10 [&>svg]:h-40 [&>svg]:w-40'>
            {icon}
          </div>
        ) : null}
      </div>
      <div className='p-8 pt-0'>
        {description ? (
          <p className='mb-8 text-muted-foreground'>{description}</p>
        ) : null}
        <div className='flex flex-col items-center justify-center gap-4 sm:flex-row'>
          {children}
        </div>
      </div>
    </div>
  )
}

export default ActionCard
