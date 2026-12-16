import React, { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const BookingsTable = ({ bookings = [] }) => {
  const [filter, setFilter] = useState('all');

  const defaultBookings = [
    {
      id: 1,
      customer: 'Olivia Martin',
      device: 'iPhone 13',
      issue: 'Cracked Screen',
      date: '2026-06-25',
      time: '10:00 AM',
      status: 'confirmed',
      technician: 'Daniel Carter',
    },
    {
      id: 2,
      customer: 'Noah Williams',
      device: 'MacBook Pro',
      issue: 'Battery Not Charging',
      date: '2026-06-25',
      time: '2:00 PM',
      status: 'in_progress',
      technician: 'Maya Patel',
    },
    {
      id: 3,
      customer: 'Sophia Nguyen',
      device: 'Samsung TV',
      issue: 'No Image',
      date: '2026-06-24',
      time: '11:00 AM',
      status: 'completed',
      technician: 'Jordan Kim',
    },
    {
      id: 4,
      customer: 'Ethan Brooks',
      device: 'Refrigerator',
      issue: 'Not Cooling',
      date: '2026-06-26',
      time: '9:00 AM',
      status: 'pending',
      technician: 'Elena Rivera',
    },
  ];

  const statusDetails = {
    pending: { label: 'Pending', variant: 'secondary' },
    confirmed: { label: 'Confirmed', variant: 'info' },
    in_progress: { label: 'In progress', variant: 'warning' },
    completed: { label: 'Completed', variant: 'success' },
  };

  const items = bookings.length > 0 ? bookings : defaultBookings;
  const filtered = useMemo(
    () => filter === 'all' ? items : items.filter((booking) => booking.status === filter),
    [filter, items]
  );

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      {/* Filters */}
      <div className="border-b border-border p-4 sm:p-6">
        <div className="flex flex-wrap gap-2" aria-label="Filter bookings">
          <Button
            type="button"
            size="sm"
            variant={filter === 'all' ? 'default' : 'outline'}
            aria-pressed={filter === 'all'}
            onClick={() => setFilter('all')}
          >
            All
          </Button>
          {['pending', 'confirmed', 'in_progress', 'completed'].map(status => (
            <Button
              type="button"
              key={status}
              size="sm"
              variant={filter === status ? 'default' : 'outline'}
              aria-pressed={filter === status}
              onClick={() => setFilter(status)}
            >
              {statusDetails[status].label}
            </Button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-muted/40">
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Device</TableHead>
              <TableHead>Issue</TableHead>
              <TableHead>Date & time</TableHead>
              <TableHead>Technician</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((booking) => (
              <TableRow key={booking.id}>
                <TableCell className="font-medium text-foreground">{booking.customer}</TableCell>
                <TableCell>{booking.device}</TableCell>
                <TableCell className="max-w-52 truncate">{booking.issue}</TableCell>
                <TableCell>{booking.date} · {booking.time}</TableCell>
                <TableCell>{booking.technician}</TableCell>
                <TableCell>
                  <Badge variant={statusDetails[booking.status].variant}>
                    {statusDetails[booking.status].label}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Button type="button" variant="ghost" size="sm">Edit</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {filtered.length === 0 && (
        <EmptyState
          title="No bookings found"
          description="Try another status filter or create a new booking."
          action={<Button asChild><a href="/booking">View bookings</a></Button>}
        />
      )}
    </div>
  );
};

export default BookingsTable;
