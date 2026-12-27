import React, { createElement, useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, Calendar, ChevronRight, Clock, Loader2, Search, Wrench } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../context/useAuth';
import WebLayout from '../layouts/WebLayout';
import BookingStatusBadge from '../components/BookingStatusBadge';
import EmptyState from '../components/ui/EmptyState';
import { Button } from '../components/ui/button';
import { formatDateTime, formatNumber } from '../lib/formatters';

const BookingSkeleton = () => (
  <div className="animate-pulse rounded-xl border border-border bg-card p-5" aria-hidden="true">
    <div className="mb-3 h-5 w-1/2 rounded bg-muted" />
    <div className="mb-2 h-4 w-3/4 rounded bg-muted" />
    <div className="h-3 w-1/3 rounded bg-muted" />
  </div>
);

const UserDashboard = () => {
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/v1/bookings', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.status) {
        setBookings(data.bookings ?? []);
      } else {
        setError(data.message ?? 'Could not load bookings.');
      }
    } catch {
      setError('Network error — please try again.');
      toast.error('Unable to load your bookings.');
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
    <WebLayout>
      <div className="min-h-screen bg-muted/40 px-4 py-10">
        <div className="mx-auto max-w-4xl space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-primary">Customer dashboard</p>
              <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground">
                Welcome, {user?.name ?? 'back'}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Track and manage your repair appointments.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild>
                <Link to="/find-technician">
                  <Search className="h-4 w-4" aria-hidden="true" />
                  Find a technician
                </Link>
              </Button>
              <Button type="button" variant="outline" onClick={handleLogout}>
                Sign out
              </Button>
            </div>
          </div>

          {error && (
            <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive sm:flex-row sm:items-center" role="alert">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
              <Button type="button" variant="outline" size="sm" onClick={fetchBookings}>
                Try again
              </Button>
            </div>
          )}

          {!loading && bookings.length > 0 && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: 'Total', value: bookings.length, icon: Wrench },
                { label: 'Pending', value: bookings.filter((b) => b.status === 'pending').length, icon: Clock },
                { label: 'In progress', value: bookings.filter((b) => b.status === 'in_progress').length, icon: Loader2 },
                { label: 'Completed', value: bookings.filter((b) => b.status === 'completed').length, icon: Calendar },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="rounded-xl border border-border bg-card p-4 text-center shadow-sm">
                  {createElement(Icon, { size: 20, className: 'mx-auto mb-1.5 text-primary', 'aria-hidden': 'true' })}
                  <p className="text-2xl font-bold text-foreground">{formatNumber(value)}</p>
                  <p className="text-xs text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
          )}

          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-foreground">Your appointments</h2>

            {loading && (
              <div className="space-y-4" aria-label="Loading appointments">
                {[1, 2, 3].map((i) => <BookingSkeleton key={i} />)}
              </div>
            )}

            {!loading && bookings.map((booking) => (
              <article
                key={booking._id}
                className="grid gap-4 rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md md:grid-cols-[1fr_auto]"
              >
                <div className="min-w-0">
                  <h3 className="truncate text-lg font-semibold text-foreground">
                    {booking.serviceRequested}
                  </h3>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {booking.deviceCategory}
                    {booking.technicianId?.userId?.name && ` · with ${booking.technicianId.userId.name}`}
                  </p>
                  <p className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {formatDateTime(booking.scheduledDate, booking.scheduledTime)}
                    {booking.technicianId?.userId?.phone && (
                      <span>· {booking.technicianId.userId.phone}</span>
                    )}
                  </p>
                </div>
                <div className="flex flex-row items-center justify-between gap-2 md:flex-col md:items-end">
                  <BookingStatusBadge status={booking.status} />
                  {booking.technicianId?._id && (
                    <Link
                      to={`/technician-profile/${booking.technicianId._id}`}
                      className="inline-flex min-h-9 items-center gap-0.5 text-xs font-medium text-primary hover:underline"
                    >
                      View technician <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            ))}

            {!loading && bookings.length === 0 && !error && (
              <EmptyState
                icon={<Wrench className="h-6 w-6" />}
                title="No appointments yet"
                description="Find a verified technician and schedule your first repair."
                action={
                  <Button asChild>
                    <Link to="/find-technician">
                      <Search className="h-4 w-4" aria-hidden="true" />
                      Find a technician
                    </Link>
                  </Button>
                }
              />
            )}
          </div>
        </div>
      </div>
    </WebLayout>
  );
};

export default UserDashboard;
