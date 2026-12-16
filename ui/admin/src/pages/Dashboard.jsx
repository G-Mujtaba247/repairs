import React from 'react';
import { CalendarPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
  <div className="space-y-8">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm font-medium text-primary">Operations overview</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground">Dashboard</h1>
        <p className="mt-2 text-sm text-muted-foreground">Monitor bookings and technician activity.</p>
      </div>
      <Button asChild>
        <a href="/booking">
          <CalendarPlus aria-hidden="true" />
          New booking
        </a>
      </Button>
    </div>

    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatsCard icon="Calendar" label="Total bookings" value="247" trend="12%" />
      <StatsCard icon="Wrench" label="Technicians" value="42" trend="3%" />
      <StatsCard icon="Clock" label="Pending verification" value="5" trend="2%" trendDirection="down" />
      <StatsCard icon="DollarSign" label="Revenue" value="$12,450" trend="15%" />
    </div>

    <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
      <BookingsTable />
      <div className="space-y-6">
        <Card>
          <CardHeader><CardTitle>Top technicians</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {topTechnicians.map((technician) => (
              <div key={technician.name} className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
                <div>
                  <p className="text-sm font-medium text-foreground">{technician.name}</p>
                  <p className="text-xs text-muted-foreground">{technician.jobs} jobs</p>
                </div>
                <span className="text-sm font-semibold text-warning">{technician.rating.toFixed(1)}</span>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Recent activity</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {recentActivity.map((item) => (
              <div key={item.title}>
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
