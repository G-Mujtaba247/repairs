import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { EmptyState } from '@/components/ui/EmptyState';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { getBookingStatusMeta } from '@/resources/designSystem';
import { formatDate } from '@/lib/formatters';

const defaultBookings = [
  {
    id: 'RH-2847',
    customer: 'Olivia Martin',
    device: 'iPhone 13 Pro',
    issue: 'Cracked display',
    date: '2026-06-25',
    time: '10:00 AM',
    status: 'confirmed',
    technician: 'Daniel Carter',
  },
  {
    id: 'RH-2846',
    customer: 'Noah Williams',
    device: 'MacBook Pro 14"',
    issue: 'Battery not charging',
    date: '2026-06-25',
    time: '2:00 PM',
    status: 'in_progress',
    technician: 'Maya Patel',
  },
  {
    id: 'RH-2845',
    customer: 'Sophia Nguyen',
    device: 'Samsung QLED TV',
    issue: 'No picture output',
    date: '2026-06-24',
    time: '11:00 AM',
    status: 'completed',
    technician: 'Jordan Kim',
  },
  {
    id: 'RH-2844',
    customer: 'Ethan Brooks',
    device: 'French Door Fridge',
    issue: 'Not cooling evenly',
    date: '2026-06-26',
    time: '9:00 AM',
    status: 'pending',
    technician: 'Elena Rivera',
  },
];

const filterOptions = ['all', 'pending', 'confirmed', 'in_progress', 'completed'];

const BookingsTable = ({ bookings = [] }) => {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const items = bookings.length > 0 ? bookings : defaultBookings;
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((booking) => {
      const matchesStatus = filter === 'all' || booking.status === filter;
      const matchesQuery = !q || [booking.id, booking.customer, booking.device, booking.issue, booking.technician]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(q));
      return matchesStatus && matchesQuery;
    });
  }, [filter, items, query]);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      <div className="flex flex-col gap-3 border-b border-border p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-base font-semibold text-foreground">Recent bookings</h2>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search bookings…"
              aria-label="Search recent bookings"
              className="h-9 pl-9 text-sm"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter bookings by status">
          {filterOptions.map((status) => {
            const label = status === 'all' ? 'All' : getBookingStatusMeta(status).label;
            const active = filter === status;
            return (
              <Button
                type="button"
                key={status}
                size="sm"
                variant={active ? 'default' : 'outline'}
                aria-pressed={active}
                onClick={() => setFilter(status)}
              >
                {label}
              </Button>
            );
          })}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/40">
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Device</TableHead>
                <TableHead>Issue</TableHead>
                <TableHead>Date &amp; time</TableHead>
                <TableHead>Technician</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((booking) => {
                const statusMeta = getBookingStatusMeta(booking.status);
                return (
                  <TableRow key={booking.id}>
                    <TableCell className="whitespace-nowrap font-medium text-foreground">{booking.customer}</TableCell>
                    <TableCell className="whitespace-nowrap">{booking.device}</TableCell>
                    <TableCell className="max-w-48 truncate" title={booking.issue}>{booking.issue}</TableCell>
                    <TableCell className="whitespace-nowrap text-muted-foreground">
                      {formatDate(booking.date)} · {booking.time}
                    </TableCell>
                    <TableCell className="whitespace-nowrap">{booking.technician}</TableCell>
                    <TableCell>
                      <Badge variant={statusMeta.variant}>{statusMeta.label}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button asChild variant="ghost" size="sm">
                        <Link to="/booking">Manage</Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      ) : (
        <div className="p-6">
          <EmptyState
            title="No bookings match your filters"
            description="Try a different status or search term, or view all bookings."
            action={
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setFilter('all');
                  setQuery('');
                }}
              >
                Reset filters
              </Button>
            }
          />
        </div>
      )}
    </div>
  );
};

export default BookingsTable;
