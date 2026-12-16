import * as React from "react"

import { cn } from "@/lib/utils"

function EmptyState({ title, description, action, icon, className }) {
  return (
    <div className={cn("flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card px-6 py-10 text-center", className)}>
      {icon && <div className="mb-4 text-muted-foreground" aria-hidden="true">{icon}</div>}
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      {description && <p className="mt-2 max-w-md text-sm text-muted-foreground">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

export { EmptyState }
