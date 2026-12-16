import React from 'react';
import { CalendarCheck, Clock3, DollarSign, Wrench } from 'lucide-react';

const StatsCard = ({ icon, label, value, trend, trendDirection = 'up' }) => {
  const isPositive = trendDirection === 'up';
  const icons = {
    Calendar: CalendarCheck,
    Wrench,
    Clock: Clock3,
    DollarSign,
  };
  const Icon = icons[icon];
  
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <p className="mt-2 text-3xl font-bold text-foreground">{value}</p>
          {trend && (
            <p className={`mt-2 text-sm ${isPositive ? 'text-success' : 'text-destructive'}`}>
              {isPositive ? '↑' : '↓'} {trend} vs last month
            </p>
          )}
        </div>
        {Icon && (
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
        )}
      </div>
    </div>
  );
};

export default StatsCard;
