import React from 'react';
import { Inbox } from 'lucide-react';
import { cn } from '@/lib/utils';

const EmptyState = ({ title = 'No data available', description = '', icon, action, className = '' }) => {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card px-6 py-12 text-center',
        className
      )}
    >
      <div
        className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-muted text-muted-foreground"
        aria-hidden="true"
      >
        {icon || <Inbox className="h-6 w-6" />}
      </div>
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      {description && <p className="mt-2 max-w-md text-sm text-muted-foreground">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
};

export default React.memo(EmptyState);
