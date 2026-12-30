import React from 'react'

const Skeleton = ({ className = '', variant = 'text', style }) => {
  const base = 'animate-pulse bg-muted/60 dark:bg-muted/40 rounded'
  const size = variant === 'avatar' ? 'w-10 h-10 rounded-full' : variant === 'title' ? 'h-6 w-3/4 mb-2' : 'h-4 w-full'
  return <div aria-hidden="true" className={`${base} ${size} ${className}`} style={style} />
}

export default React.memo(Skeleton)
