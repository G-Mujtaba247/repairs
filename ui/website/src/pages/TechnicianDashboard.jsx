import React, { createElement, useCallback, useEffect, useState } from 'react';
import { Calendar, Clock, Loader2, User, Wrench, CheckCircle2, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../context/useAuth';
import WebLayout from '../layouts/WebLayout';
import { bookingStatuses } from '../resources/designSystem';

// ── Status badge ──────────────────────────────────────────────────────────────
const StatusBadge = ({ status }) => {
  const info = bookingStatuses.find(s => s.value === status) ?? {
    label: status,
  };
  const statusStyles = {
    pending: 'bg-muted text-muted-foreground',
    confirmed: 'bg-primary/10 text-primary',
    in_progress: 'bg-warning/10 text-warning',
    completed: 'bg-primary/10 text-primary',
    cancelled: 'bg-destructive/10 text-destructive',
  };
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyles[status] || statusStyles.pending}`}
    >
      {info.label}
    </span>
  );
};

// ── Skeleton row ──────────────────────────────────────────────────────────────
const BookingSkeleton = () => (
  <div className="bg-card  border border-border  rounded-xl p-5 animate-pulse">
    <div className="h-5 bg-muted  rounded w-1/3 mb-3" />
    <div className="h-4 bg-muted  rounded w-1/2 mb-2" />
    <div className="h-3 bg-muted  rounded w-1/4" />
  </div>
);

// ── Main component ────────────────────────────────────────────────────────────
const TechnicianDashboard = () => {
  const { token, user, logout } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [updating, setUpdating] = useState(null); // id of booking being updated
  const [error,    setError]    = useState('');

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    try {
      const res  = await fetch('/api/v1/bookings', {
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
      const res  = await fetch(`/api/v1/bookings/${id}/status`, {
        method:  'PATCH',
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
        toast.success(`Booking ${status.replace('_', ' ')}.`);
        await fetchBookings();
      }
    } catch {
      toast.error('Network error — could not update status.');
    } finally {
      setUpdating(null);
    }
  };

  return (
    <WebLayout>
      <main className="min-h-screen bg-muted  py-10 px-4">
        <div className="max-w-4xl mx-auto space-y-8">

          {/* Header */}
          <div className="flex flex-wrap justify-between gap-4 items-end">
            <div>
              <p className="text-primary font-semibold text-sm">Technician workspace</p>
              <h1 className="text-3xl font-bold text-foreground ">
                Welcome, {user?.name ?? 'Technician'} 👋
              </h1>
              <p className="text-muted-foreground  mt-1">
                Manage your incoming booking requests.
              </p>
            </div>
            <button
              onClick={() => { logout(); window.location.href = '/auth'; }}
              className="text-muted-foreground hover:text-foreground dark:hover:text-muted-foreground text-sm font-medium transition-colors"
            >
              Sign out
            </button>
          </div>

          {/* Error */}
          {error && (
            <p className="bg-destructive/10  text-destructive  border border-destructive/30  p-4 rounded-xl text-sm">
              {error}
            </p>
          )}

          {/* Stats strip */}
          {!loading && bookings.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Total',       value: bookings.length,                                               icon: Wrench },
                { label: 'Pending',     value: bookings.filter(b => b.status === 'pending').length,           icon: Clock },
                { label: 'In Progress', value: bookings.filter(b => b.status === 'in_progress').length,       icon: Loader2 },
                { label: 'Completed',   value: bookings.filter(b => b.status === 'completed').length,         icon: CheckCircle2 },
              ].map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="bg-card  border border-border  rounded-xl p-4 text-center"
                >
                  {createElement(Icon, { size: 20, className: 'text-primary mx-auto mb-1' })}
                  <p className="text-2xl font-bold text-foreground ">{value}</p>
                  <p className="text-xs text-muted-foreground ">{label}</p>
                </div>
              ))}
            </div>
          )}

          {/* Booking list */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-foreground ">
              Booking Requests
            </h2>

            {/* Skeleton */}
            {loading && (
              <div className="space-y-4">
                {[1, 2, 3].map(i => <BookingSkeleton key={i} />)}
              </div>
            )}

            {/* Populated */}
            {!loading && bookings.map(booking => (
              <article
                key={booking._id}
                className="bg-card  border border-border  rounded-xl p-5 flex flex-wrap justify-between gap-4 hover:shadow-md transition-shadow"
              >
                <div className="space-y-1 min-w-0">
                  <h3 className="font-bold text-foreground  truncate">
                    {booking.serviceRequested}
                  </h3>
                  <p className="text-muted-foreground  text-sm flex items-center gap-1.5">
                    <User size={12} />
                    {booking.customerId?.name}
                    {(booking.customerId?.phone || booking.customerId?.email) && (
                      <> · {booking.customerId.phone || booking.customerId.email}</>
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <Calendar size={12} />
                    {booking.scheduledDate} at {booking.scheduledTime}
                  </p>
                  <p className="text-xs text-muted-foreground">{booking.deviceCategory}</p>
                </div>

                <div className="flex flex-col items-end justify-between gap-2 shrink-0">
                  <StatusBadge status={booking.status} />

                  {/* Action buttons based on current status */}
                  <div className="flex gap-2 flex-wrap justify-end">
                    {booking.status === 'pending' && (
                      <>
                        <ActionButton
                          onClick={() => updateStatus(booking._id, 'accepted')}
                          loading={updating === booking._id}
                          className="bg-primary hover:bg-primary/90"
                          icon={<CheckCircle2 size={14} />}
                        >
                          Accept
                        </ActionButton>
                        <ActionButton
                          onClick={() => updateStatus(booking._id, 'rejected')}
                          loading={updating === booking._id}
                          className="bg-destructive hover:bg-destructive/90"
                          icon={<XCircle size={14} />}
                        >
                          Reject
                        </ActionButton>
                      </>
                    )}
                    {booking.status === 'accepted' && (
                      <ActionButton
                        onClick={() => updateStatus(booking._id, 'in_progress')}
                        loading={updating === booking._id}
                        className="bg-primary hover:bg-primary/90"
                        icon={<Loader2 size={14} />}
                      >
                        Start work
                      </ActionButton>
                    )}
                    {booking.status === 'in_progress' && (
                      <ActionButton
                        onClick={() => updateStatus(booking._id, 'completed')}
                        loading={updating === booking._id}
                        className="bg-primary hover:bg-primary/90"
                        icon={<CheckCircle2 size={14} />}
                      >
                        Mark complete
                      </ActionButton>
                    )}
                  </div>
                </div>
              </article>
            ))}

            {/* Empty state */}
            {!loading && bookings.length === 0 && !error && (
              <div className="bg-card  border border-border  rounded-xl p-12 text-center">
                <Wrench className="text-muted-foreground mx-auto mb-4" size={40} />
                <h3 className="font-semibold text-foreground  mb-2">
                  No booking requests yet
                </h3>
                <p className="text-muted-foreground  text-sm">
                  Requests will appear here once customers book your services.
                </p>
              </div>
            )}
          </div>

        </div>
      </main>
    </WebLayout>
  );
};

// ── Helper: action button ─────────────────────────────────────────────────────
const ActionButton = ({ onClick, loading, className, icon, children }) => (
  <button
    onClick={onClick}
    disabled={loading}
    className={`inline-flex items-center gap-1 text-background rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-50 ${className}`}
  >
    {loading ? <Loader2 size={14} className="animate-spin" /> : icon}
    {children}
  </button>
);

export default TechnicianDashboard;
