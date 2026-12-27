import React from 'react'
import { cn } from '@/lib/utils'

const Badge = ({ children, variant = 'default', className = '', ...props }) => {
  const base = 'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold leading-tight'
  const variants = {
    default: 'border-transparent bg-primary/12 text-primary',
    secondary: 'border-transparent bg-secondary text-secondary-foreground',
    success: 'border-transparent bg-success/15 text-success',
    warning: 'border-transparent bg-warning/15 text-warning',
    error: 'border-transparent bg-destructive/12 text-destructive',
    destructive: 'border-transparent bg-destructive/12 text-destructive',
    info: 'border-transparent bg-info/15 text-info',
    outline: 'border-border bg-background text-foreground',
  }

  return (
    <span className={cn(base, variants[variant] || variants.default, className)} {...props}>
      {children}
    </span>
  )
}

export default React.memo(Badge)
