import React, { createElement, useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Calendar, CheckCircle2, Clock, Loader2, User, Wrench, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../context/useAuth';
import WebLayout from '../layouts/WebLayout';
import BookingStatusBadge from '../components/BookingStatusBadge';
import EmptyState from '../components/ui/EmptyState';
import { Button } from '../components/ui/button';
import { formatDateTime, formatNumber } from '../lib/formatters';

const BookingSkeleton = () => (
  <div className="animate-pulse rounded-xl border border-border bg-card p-5" aria-hidden="true">
    <div className="mb-3 h-5 w-1/3 rounded bg-muted" />
    <div className="mb-2 h-4 w-1/2 rounded bg-muted" />
    <div className="h-3 w-1/4 rounded bg-muted" />
  </div>
);

const TechnicianDashboard = () => {
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);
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
        setError(data.message ?? 'Could not load requests.');
      }
    } catch {
      setError('Network error — please try again.');
      toast.error('Unable to load booking requests.');
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const updateStatus = async (id, status) => {
    setUpdating(id);
    try {
      const res = await fetch(`/api/v1/bookings/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!data.status) {
        toast.error(data.message ?? 'Failed to update status.');
      } else {
        toast.success(`Booking ${status.replace(/_/g, ' ')}.`);
        await fetchBookings();
      }
    } catch {
      toast.error('Network error — could not update status.');
    } finally {
      setUpdating(null);
    }
  };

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
              <p className="text-sm font-semibold text-primary">Technician workspace</p>
              <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground">
                Welcome, {user?.name ?? 'Technician'}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Manage your incoming booking requests.
              </p>
            </div>
            <Button type="button" variant="outline" onClick={handleLogout} className="w-fit">
              Sign out
            </Button>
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
                { label: 'Completed', value: bookings.filter((b) => b.status === 'completed').length, icon: CheckCircle2 },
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
            <h2 className="text-lg font-semibold text-foreground">Booking requests</h2>

            {loading && (
              <div className="space-y-4" aria-label="Loading booking requests">
                {[1, 2, 3].map((i) => <BookingSkeleton key={i} />)}
              </div>
            )}

            {!loading && bookings.map((booking) => {
              const isBusy = updating === booking._id;
              return (
                <article
                  key={booking._id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md sm:flex-row"
                >
                  <div className="min-w-0 space-y-1.5">
                    <h3 className="truncate font-semibold text-foreground">
                      {booking.serviceRequested}
                    </h3>
                    <p className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
                      <User className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {booking.customerId?.name || 'Customer'}
                      {(booking.customerId?.phone || booking.customerId?.email) && (
                        <span>· {booking.customerId.phone || booking.customerId.email}</span>
                      )}
                    </p>
                    <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {formatDateTime(booking.scheduledDate, booking.scheduledTime)}
                    </p>
                    <p className="text-xs text-muted-foreground">{booking.deviceCategory}</p>
                  </div>

                  <div className="flex shrink-0 flex-row flex-wrap items-center justify-between gap-2 sm:flex-col sm:items-end">
                    <BookingStatusBadge status={booking.status} />

                    <div className="flex flex-wrap justify-end gap-2">
                      {booking.status === 'pending' && (
                        <>
                          <Button
                            type="button"
                            size="sm"
                            loading={isBusy}
                            onClick={() => updateStatus(booking._id, 'accepted')}
                          >
                            {!isBusy && <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
                            Accept
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="destructive"
                            loading={isBusy}
                            onClick={() => updateStatus(booking._id, 'rejected')}
                          >
                            {!isBusy && <XCircle className="h-3.5 w-3.5" aria-hidden="true" />}
                            Reject
                          </Button>
                        </>
                      )}
                      {booking.status === 'accepted' && (
                        <Button
                          type="button"
                          size="sm"
                          loading={isBusy}
                          onClick={() => updateStatus(booking._id, 'in_progress')}
                        >
                          {!isBusy && <Loader2 className="h-3.5 w-3.5" aria-hidden="true" />}
                          Start work
                        </Button>
                      )}
                      {booking.status === 'in_progress' && (
                        <Button
                          type="button"
                          size="sm"
                          loading={isBusy}
                          onClick={() => updateStatus(booking._id, 'completed')}
                        >
                          {!isBusy && <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
                          Mark complete
                        </Button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}

            {!loading && bookings.length === 0 && !error && (
              <EmptyState
                icon={<Wrench className="h-6 w-6" />}
                title="No booking requests yet"
                description="Requests will appear here once customers book your services."
              />
            )}
          </div>
        </div>
      </div>
    </WebLayout>
  );
};

export default TechnicianDashboard;
