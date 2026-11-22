import React from 'react'
import { cn } from '@/lib/utils'

const Badge = ({ children, variant = 'default', className = '' }) => {
  const base = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium'
  const variants = {
    default: 'bg-muted text-muted-foreground',
    success: 'bg-primary/10 text-primary',
    warning: 'bg-warning/10 text-warning',
    error: 'bg-destructive/10 text-destructive',
    info: 'bg-primary/10 text-primary',
  }

  return (
    <span className={cn(base, variants[variant] || variants.default, className)}>
      {children}
    </span>
  )
}

export default React.memo(Badge)
