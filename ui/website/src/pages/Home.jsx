import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { toast } from 'sonner';
import BookingForm from '../components/BookingForm';
import FAQSection from '../components/FAQSection';
import HeroSection from '../components/HeroSection';
import HowItWorksSection from '../components/HowItWorksSection';
import ServiceCard from '../components/ServiceCard';
import WebLayout from '../layouts/WebLayout';
import { homeContent } from '../data/siteContent';
import { repairCategories } from '../resources/designSystem';
import { BOOKING_CREATE } from '../resources/server_apis';
import apiClient from '../services/api';

const Home = () => {
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [isBookingSubmitting, setIsBookingSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState('');

  const handleBookService = () => {
    setBookingError('');
    setShowBookingForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookingSubmit = async (formData) => {
    const category = repairCategories.find(({ id }) => id === formData.deviceType);
    if (!category) {
      setBookingError('Select a repair category before submitting.');
      return;
    }

    setIsBookingSubmitting(true);
    setBookingError('');
    try {
      const response = await apiClient.post(BOOKING_CREATE, {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        category: category.name,
        issue: formData.issue,
        message: formData.description,
        priority: formData.priority,
        repairDate: formData.date,
        repairTime: formData.time,
        locationName: formData.address,
      });

      if (!response.data?.status) {
        throw new Error(response.data?.message || 'Unable to submit your repair request.');
      }

      setShowBookingForm(false);
      toast.success(response.data.message || 'Your repair request was submitted.');
    } catch (error) {
      const message = error.response?.data?.message || error.data?.message || error.message ||
        'Unable to submit your repair request. Please try again.';
      setBookingError(message);
    } finally {
      setIsBookingSubmitting(false);
    }
  };

  useEffect(() => {
    if (!showBookingForm) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setShowBookingForm(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showBookingForm]);

  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <WebLayout>
      {showBookingForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-card text-card-foreground shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card p-4 sm:p-6">
              <h2 id="booking-modal-title" className="text-xl font-bold text-foreground sm:text-2xl">
                Request a repair
              </h2>
              <button
                type="button"
                onClick={() => setShowBookingForm(false)}
                aria-label="Close booking form"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <div className="p-3 sm:p-6">
              <BookingForm
                onSubmit={handleBookingSubmit}
                onCancel={() => setShowBookingForm(false)}
                submitting={isBookingSubmitting}
                submitError={bookingError}
              />
            </div>
          </div>
        </div>
      )}

      <div>
        <HeroSection content={{ ...homeContent.hero, primaryHref: '/find-technician' }} onSecondaryAction={scrollToServices} />

        <section id="services" className="scroll-mt-20 bg-muted/40 px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {homeContent.services.title}
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">{homeContent.services.description}</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {repairCategories.map((category) => (
                <ServiceCard
                  key={category.id}
                  categoryId={category.id}
                  icon={category.icon}
                  title={category.name}
                  description={category.description}
                  issues={category.issues}
                  requestLabel={homeContent.services.requestLabel}
                  onBook={handleBookService}
                />
              ))}
            </div>
          </div>
        </section>

        <HowItWorksSection content={homeContent.process} />
        <FAQSection title={homeContent.faqTitle} faqs={homeContent.faqs} />

        <section className="bg-primary px-4 py-16 text-primary-foreground sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {homeContent.finalCta.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/85">
              {homeContent.finalCta.description}
            </p>
            <button
              type="button"
              onClick={handleBookService}
              className="mt-8 inline-flex min-h-11 items-center justify-center rounded-lg bg-background px-6 py-3 font-semibold text-foreground transition-colors hover:bg-background/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
            >
              {homeContent.finalCta.action}
            </button>
          </div>
        </section>
      </div>
    </WebLayout>
  );
};

export default Home;
