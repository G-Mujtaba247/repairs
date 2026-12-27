import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarPlus, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatCurrency, formatNumber, pluralize } from '@/lib/formatters';
import StatsCard from '../components/StatsCard';
import BookingsTable from '../components/BookingsTable';

const topTechnicians = [
  { name: 'Daniel Carter', jobs: 45, rating: 4.9 },
  { name: 'Maya Patel', jobs: 38, rating: 4.8 },
  { name: 'Jordan Kim', jobs: 32, rating: 4.7 },
];

const recentActivity = [
  { title: 'Booking RH-2847 completed', time: '2 hours ago' },
  { title: 'New request from Olivia Martin', time: '4 hours ago' },
  { title: 'New 5-star review received', time: '6 hours ago' },
];

const Dashboard = () => (
  <div className="space-y-6 sm:space-y-8">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-medium text-primary">Operations overview</p>
          <Badge variant="outline">Sample preview</Badge>
        </div>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Dashboard</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">Monitor bookings, technicians, and recent repair activity.</p>
      </div>
      <Button asChild className="w-full sm:w-auto">
        <Link to="/booking">
          <CalendarPlus aria-hidden="true" />
          Manage bookings
        </Link>
      </Button>
    </div>

    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatsCard icon="Calendar" label="Total bookings" value={formatNumber(247)} trend="12%" />
      <StatsCard icon="Wrench" label="Active technicians" value={formatNumber(42)} trend="3%" />
      <StatsCard icon="Clock" label="Pending verification" value={formatNumber(5)} trend="2%" trendDirection="down" />
      <StatsCard icon="DollarSign" label="Monthly revenue" value={formatCurrency(12450)} trend="15%" />
    </div>

    <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
      <BookingsTable />
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Top technicians</CardTitle>
            <CardDescription>Highest completed job volume</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {topTechnicians.map((technician) => (
              <div key={technician.name} className="flex items-center justify-between gap-3 rounded-lg bg-muted/50 p-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{technician.name}</p>
                  <p className="text-xs text-muted-foreground">{pluralize(technician.jobs, 'job')}</p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-foreground">
                  <Star className="h-3.5 w-3.5 fill-warning text-warning" aria-hidden="true" />
                  {technician.rating.toFixed(1)}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent activity</CardTitle>
            <CardDescription>Latest operational updates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivity.map((item) => (
              <div key={item.title} className="border-b border-border/60 pb-3 last:border-0 last:pb-0">
                <p className="text-sm font-medium text-foreground">{item.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.time}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
);

export default Dashboard;
