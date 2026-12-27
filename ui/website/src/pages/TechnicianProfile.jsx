import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Star, CheckCircle2, Mail, Phone, Clock,
  Wrench, Loader2, AlertCircle, Calendar, ChevronDown, ChevronUp
} from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../context/useAuth';
import WebLayout from '../layouts/WebLayout';
import { formatCurrency, formatTime, pluralize } from '../lib/formatters';

// ── Star Rating ───────────────────────────────────────────────────────────────
const StarRating = ({ rating, size = 16 }) => (
  <div className="flex items-center gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map(i => (
      <Star
        key={i}
        size={size}
        className={i <= Math.floor(rating)
          ? 'text-warning fill-warning'
          : 'text-muted-foreground'}
        aria-hidden="true"
      />
    ))}
  </div>
);

// ── Time slots (9 AM – 5 PM, 30-min intervals) ───────────────────────────────
const TIME_SLOTS = Array.from({ length: 16 }, (_, i) => {
  const hour = 9 + Math.floor(i / 2);
  const min  = i % 2 === 0 ? '00' : '30';
  return `${String(hour).padStart(2, '0')}:${min}`;
});

const getTomorrow = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
};

// ── Profile skeleton ──────────────────────────────────────────────────────────
const ProfileSkeleton = () => (
  <div className="space-y-6 animate-pulse">
    <div className="h-10 bg-muted  rounded w-24" />
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-card  rounded-xl p-6 space-y-4">
        <div className="w-28 h-28 rounded-full bg-muted " />
        <div className="h-6 bg-muted  rounded w-1/2" />
        <div className="h-4 bg-muted  rounded w-3/4" />
        <div className="h-16 bg-muted  rounded" />
      </div>
      <div className="bg-card  rounded-xl p-6 space-y-4">
        <div className="h-6 bg-muted  rounded w-1/3" />
        {[1,2,3].map(i => <div key={i} className="h-20 bg-muted  rounded" />)}
      </div>
    </div>
  </div>
);

// ── Main Page ─────────────────────────────────────────────────────────────────
const TechnicianProfile = () => {
  const { id }          = useParams();
  const navigate        = useNavigate();
  const { isLoggedIn, token } = useAuth();

  const [profile,          setProfile]          = useState(null);
  const [loading,          setLoading]          = useState(true);
  const [error,            setError]            = useState('');
  const [selectedService,  setSelectedService]  = useState(null);
  const [showBooking,      setShowBooking]      = useState(false);
  const [submitting,       setSubmitting]       = useState(false);
  const [showAvailability, setShowAvailability] = useState(false);
  const [bookingData,      setBookingData]      = useState({
    issueDescription: '',
    scheduledDate:    '',
    scheduledTime:    '',
  });

  const fetchProfile = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res  = await fetch(`/api/v1/technicians/${id}`);
      const data = await res.json();
      if (data.status) {
        setProfile(data.profile);
      } else {
        setError(data.message ?? 'Failed to load profile');
      }
    } catch {
      setError('Network error — please try again.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { fetchProfile(); }, [fetchProfile]);

  const handleSelectService = (service) => {
    setSelectedService(service);
    setShowBooking(true);
    // Scroll to booking form
    setTimeout(() => document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitBooking = async (e) => {
    e.preventDefault();

    if (!isLoggedIn) {
      toast.error('Please sign in to book a service');
      navigate('/auth', { state: { from: { pathname: `/technician-profile/${id}` } } });
      return;
    }

    if (!bookingData.scheduledDate || !bookingData.scheduledTime) {
      toast.error('Please select both a date and a time slot.');
      return;
    }

    setSubmitting(true);
    try {
      const res  = await fetch('/api/v1/bookings', {
        method:  'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          technicianId:     profile._id,
          deviceCategory:   selectedService.category,
          serviceRequested: selectedService.name,
          issueDescription: bookingData.issueDescription,
          scheduledDate:    bookingData.scheduledDate,
          scheduledTime:    bookingData.scheduledTime,
          price:            selectedService.price,
        }),
      });
      const data = await res.json();

      if (data.status) {
        toast.success('Booking created! Check your dashboard for updates.');
        navigate('/customer-dashboard');
      } else {
        toast.error(data.message ?? 'Failed to create booking.');
      }
    } catch {
      toast.error('Network error — please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const cancelBooking = () => {
    setShowBooking(false);
    setSelectedService(null);
    setBookingData({ issueDescription: '', scheduledDate: '', scheduledTime: '' });
  };

  // ── Loading ─────────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <WebLayout>
        <div className="mx-auto max-w-5xl px-4 py-10">
          <ProfileSkeleton />
        </div>
      </WebLayout>
    );
  }

  // ── Error ───────────────────────────────────────────────────────────────────
  if (error || !profile) {
    return (
      <WebLayout>
        <div className="max-w-2xl mx-auto py-20 px-4 text-center">
          <AlertCircle className="text-destructive mx-auto mb-4" size={48} />
          <h2 className="text-xl font-semibold text-foreground  mb-2">
            {error || 'Technician not found'}
          </h2>
          <button
            type="button"
            onClick={() => navigate('/find-technician')}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back to search
          </button>
        </div>
      </WebLayout>
    );
  }

  return (
    <WebLayout>
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-10">

        {/* Back link */}
        <button
          onClick={() => navigate('/find-technician')}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary dark:hover:text-primary transition-colors"
        >
          <ArrowLeft size={15} />
          Back to search
        </button>

        {/* Two-column grid — stacks on mobile */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* ── LEFT: Profile card ──────────────────────────────────────── */}
          <div className="space-y-5">
            <div className="bg-card  border border-border  rounded-xl p-6 space-y-4">

              {/* Avatar */}
              <div className="flex items-start gap-4">
                <div className="w-24 h-24 rounded-full bg-primary/10  flex items-center justify-center overflow-hidden shrink-0 border-2 border-primary ">
                  {profile.profileImage ? (
                    <img
                      src={profile.profileImage}
                      alt={profile.userId?.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Wrench className="text-primary " size={36} />
                  )}
                </div>
                <div className="space-y-1 min-w-0">
                  <h1 className="text-2xl font-bold text-foreground ">
                    {profile.userId?.name ?? 'Technician'}
                  </h1>
                  <div className="flex items-center gap-2 flex-wrap">
                    <StarRating rating={profile.rating} />
                    <span className="text-sm text-muted-foreground">
                      {profile.rating?.toFixed(1)} ({pluralize(profile.reviewCount, 'review')})
                    </span>
                  </div>
                  {profile.verificationStatus === 'verified' && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                      <CheckCircle2 size={11} /> Verified
                    </span>
                  )}
                </div>
              </div>

              {/* Bio */}
              {profile.bio && (
                <div>
                  <h3 className="text-sm font-semibold text-foreground  mb-1">About</h3>
                  <p className="text-sm text-muted-foreground  leading-relaxed">
                    {profile.bio}
                  </p>
                </div>
              )}

              {/* Experience */}
              <div className="text-sm text-muted-foreground ">
                <span className="font-semibold text-foreground ">{profile.yearsExperience}</span> years in the industry
              </div>

              {/* Contact */}
              <div className="border-t border-border  pt-4 space-y-2">
                <h3 className="text-sm font-semibold text-foreground ">Contact</h3>
                {profile.userId?.email && (
                  <p className="flex items-center gap-2 text-sm text-muted-foreground ">
                    <Mail size={13} className="text-primary shrink-0" />
                    {profile.userId.email}
                  </p>
                )}
                {profile.userId?.phone && (
                  <p className="flex items-center gap-2 text-sm text-muted-foreground ">
                    <Phone size={13} className="text-primary shrink-0" />
                    {profile.userId.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Specialties */}
            <div className="bg-card  border border-border  rounded-xl p-5 space-y-3">
              <h3 className="font-semibold text-foreground ">Specialties</h3>
              <div className="flex flex-wrap gap-2">
                {profile.deviceCategories?.map(cat => (
                  <span
                    key={cat}
                    className="px-3 py-1 bg-primary/10  text-primary  text-sm font-medium rounded-full border border-primary "
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>

            {/* Availability — collapsible */}
            {profile.availability?.length > 0 && (
              <div className="bg-card  border border-border  rounded-xl overflow-hidden">
                <button
                  onClick={() => setShowAvailability(v => !v)}
                  className="w-full flex items-center justify-between p-5 text-left"
                  aria-expanded={showAvailability}
                >
                  <h3 className="font-semibold text-foreground  flex items-center gap-2">
                    <Calendar size={16} className="text-primary" />
                    Availability
                  </h3>
                  {showAvailability ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {showAvailability && (
                  <div className="border-t border-border  px-5 pb-5 space-y-2">
                    {profile.availability.map((slot, i) => (
                      <div key={i} className="flex justify-between text-sm py-1.5 border-b border-border  last:border-0">
                        <span className="font-medium text-foreground">{slot.day}</span>
                        <span className="text-muted-foreground">{formatTime(slot.from)} – {formatTime(slot.to)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ── RIGHT: Services ──────────────────────────────────────────── */}
          <div className="space-y-5">
            <div className="bg-card  border border-border  rounded-xl p-6 space-y-4">
              <h2 className="text-xl font-bold text-foreground ">Services Offered</h2>

              {profile.servicesOffered?.length > 0 ? (
                <div className="space-y-3">
                  {profile.servicesOffered.map((service, idx) => {
                    const isSelected = selectedService === service;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectService(service)}
                        className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                          isSelected
                            ? 'border-primary bg-primary/10 '
                            : 'border-border  hover:border-primary  bg-muted/50 '
                        }`}
                        aria-pressed={isSelected}
                      >
                        <div className="flex justify-between items-start gap-2">
                          <div className="min-w-0">
                            <h4 className="font-semibold text-foreground  truncate">
                              {service.name}
                            </h4>
                            <p className="text-xs text-muted-foreground  mt-0.5">
                              {service.category}
                            </p>
                          </div>
                          <span className="shrink-0 font-bold text-primary">
                            {formatCurrency(service.price)}
                          </span>
                        </div>
                        {service.description && (
                          <p className="text-sm text-muted-foreground  mt-2">
                            {service.description}
                          </p>
                        )}
                        {service.estimatedDuration && (
                          <p className="flex items-center gap-1 text-xs text-muted-foreground mt-2">
                            <Clock size={11} />
                            Est. {service.estimatedDuration}
                          </p>
                        )}
                        {isSelected && (
                          <p className="text-xs text-primary  font-semibold mt-2">
                            ✓ Selected — fill in the booking form below
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground ">No services listed yet.</p>
              )}

              {!showBooking && profile.servicesOffered?.length > 0 && (
                <p className="text-xs text-muted-foreground text-center pt-2">
                  Click a service above to open the booking form.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* ── Booking form ───────────────────────────────────────────────── */}
        {showBooking && selectedService && (
          <div
            id="booking-form"
            className="bg-card  border border-border  rounded-xl p-6 max-w-2xl space-y-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-foreground ">
                  Book: {selectedService.name}
                </h2>
                <p className="text-sm text-muted-foreground">
                  with {profile.userId?.name} · <span className="font-semibold text-primary">{formatCurrency(selectedService.price)}</span>
                </p>
              </div>
              <button
                onClick={cancelBooking}
                className="text-muted-foreground hover:text-muted-foreground dark:hover:text-muted-foreground transition-colors"
                aria-label="Cancel booking"
              >
                ✕
              </button>
            </div>

            {!isLoggedIn && (
              <div className="flex items-start gap-2 rounded-lg border border-warning/30 bg-warning/10 p-3 text-sm text-foreground">
                <AlertCircle size={15} className="shrink-0 mt-0.5" />
                You'll need to sign in before confirming your booking.
              </div>
            )}

            <form onSubmit={handleSubmitBooking} className="space-y-4">
              {/* Issue description */}
              <div className="space-y-1.5">
                <label
                  htmlFor="issueDescription"
                  className="text-sm font-medium text-foreground "
                >
                  Describe the issue <span className="text-destructive">*</span>
                </label>
                <textarea
                  id="issueDescription"
                  name="issueDescription"
                  value={bookingData.issueDescription}
                  onChange={handleBookingChange}
                  required
                  rows={3}
                  placeholder="What needs to be repaired and what symptoms are you seeing?"
                  className="w-full border border-border  rounded-lg px-3 py-2.5 text-sm bg-card  text-foreground  placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                />
              </div>

              {/* Date & time — side by side on sm+ */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="scheduledDate"
                    className="text-sm font-medium text-foreground "
                  >
                    Preferred date <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="scheduledDate"
                    type="date"
                    name="scheduledDate"
                    value={bookingData.scheduledDate}
                    onChange={handleBookingChange}
                    min={getTomorrow()}
                    required
                    className="w-full border border-border  rounded-lg px-3 py-2.5 text-sm bg-card  text-foreground  focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="scheduledTime"
                    className="text-sm font-medium text-foreground "
                  >
                    Preferred time <span className="text-destructive">*</span>
                  </label>
                  <select
                    id="scheduledTime"
                    name="scheduledTime"
                    value={bookingData.scheduledTime}
                    onChange={handleBookingChange}
                    required
                    className="w-full border border-border  rounded-lg px-3 py-2.5 text-sm bg-card  text-foreground  focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select a time</option>
                    {TIME_SLOTS.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-primary py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
                >
                  {submitting ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : null}
                  {submitting ? 'Booking…' : 'Confirm booking'}
                </button>
                <button
                  type="button"
                  onClick={cancelBooking}
                  className="flex-1 py-3 border border-border  text-foreground  font-semibold rounded-lg hover:bg-muted  transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </WebLayout>
  );
};

export default TechnicianProfile;
