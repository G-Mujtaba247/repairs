import React, { useState } from 'react';
import { Check } from 'lucide-react';
import CategoryIcon from './CategoryIcon';
import { formatDateTime } from '../lib/formatters';
import { repairCategories, repairPriorities } from '../resources/designSystem';
import { validateEmail, validatePhone } from '../lib/validations';

const getLocalDate = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const BookingForm = ({ onSubmit, onCancel, technicianId, submitting = false, submitError = '' }) => {
  const [step, setStep] = useState(1);
  const [validationErrors, setValidationErrors] = useState({});
  const [formData, setFormData] = useState({
    deviceType: '',
    issue: '',
    priority: 'medium',
    date: '',
    time: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    description: '',
  });

  const steps = [
    { number: 1, label: 'Device Type' },
    { number: 2, label: 'Issue Details' },
    { number: 3, label: 'Schedule' },
    { number: 4, label: 'Your Info' },
    { number: 5, label: 'Review' },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setValidationErrors(prev => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const getStepErrors = (stepNumber) => {
    const errors = {};
    if (stepNumber === 1 && !formData.deviceType) {
      errors.deviceType = 'Choose a device category.';
    }
    if (stepNumber === 2) {
      if (!formData.issue) errors.issue = 'Choose the main issue.';
      if (!repairPriorities.some(({ value }) => value === formData.priority)) {
        errors.priority = 'Choose a priority level.';
      }
    }
    if (stepNumber === 3) {
      if (!formData.date) errors.date = 'Choose a preferred date.';
      else if (formData.date < getLocalDate()) errors.date = 'Choose today or a future date.';
      if (!formData.time) errors.time = 'Choose a preferred time.';
    }
    if (stepNumber === 4) {
      if (!formData.firstName.trim()) errors.firstName = 'Enter your first name.';
      if (!formData.lastName.trim()) errors.lastName = 'Enter your last name.';
      if (!formData.email.trim()) errors.email = 'Enter your email address.';
      else if (!validateEmail(formData.email.trim())) errors.email = 'Enter a valid email address.';
      if (!formData.phone.trim()) errors.phone = 'Enter your phone number.';
      else if (!validatePhone(formData.phone)) errors.phone = 'Enter a valid phone number.';
    }
    return errors;
  };

  const handleNextStep = () => {
    const errors = getStepErrors(step);
    setValidationErrors(errors);
    if (!Object.keys(errors).length && step < steps.length) setStep(step + 1);
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    for (let stepNumber = 1; stepNumber < steps.length; stepNumber += 1) {
      const errors = getStepErrors(stepNumber);
      if (Object.keys(errors).length) {
        setStep(stepNumber);
        setValidationErrors(errors);
        return;
      }
    }

    if (onSubmit) {
      const payload = { ...formData };
      if (technicianId) payload.technicianId = technicianId;
      onSubmit(payload);
    }
  };

  const getSelectedCategory = () => repairCategories.find(cat => cat.id === formData.deviceType);

  return (
    <div className="mx-auto max-w-2xl rounded-lg bg-card p-4 shadow-lg sm:p-8">
      {/* Progress Indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {steps.map((s, idx) => (
            <div key={s.number} className="flex items-center flex-1">
              <div
                aria-current={step === s.number ? 'step' : undefined}
                aria-label={`Step ${s.number}: ${s.label}`}
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-all sm:h-10 sm:w-10 ${
                  step >= s.number
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {step > s.number ? <Check className="h-4 w-4" aria-hidden="true" /> : s.number}
              </div>
              {idx < steps.length - 1 && (
                <div
                  className={`mx-1 h-1 flex-1 rounded-full sm:mx-2 ${
                    step > s.number ? 'bg-primary' : 'bg-muted'
                  }`}
                ></div>
              )}
            </div>
          ))}
        </div>
        <div className="text-center">
          <p className="text-sm text-muted-foreground">Step {step} of {steps.length}</p>
          <h2 className="mt-2 text-2xl font-bold text-foreground">{steps[step - 1].label}</h2>
        </div>
      </div>

      {/* Form Content */}
      <div className="space-y-6 mb-8">
        {/* Step 1: Device Type */}
        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {repairCategories.map(category => (
              <button
                key={category.id}
                type="button"
                aria-pressed={formData.deviceType === category.id}
                onClick={() => {
                  handleInputChange({ target: { name: 'deviceType', value: category.id } });
                  setFormData(prev => ({ ...prev, issue: '' }));
                }}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  formData.deviceType === category.id
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <CategoryIcon categoryId={category.id} className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-foreground">{category.name}</h3>
                <p className="text-sm text-muted-foreground">{category.description}</p>
              </button>
            ))}
          </div>
        )}
        {validationErrors.deviceType && <p className="text-sm text-destructive" role="alert">{validationErrors.deviceType}</p>}

        {/* Step 2: Issue Details */}
        {step === 2 && getSelectedCategory() && (
          <div className="space-y-4">
            <div>
              <span className="mb-3 block text-sm font-semibold text-foreground">
                What's the main issue?
              </span>
              <div className="space-y-2">
                {getSelectedCategory().issues.map(issue => (
                  <label key={issue} className="flex min-h-11 cursor-pointer items-center rounded-lg border border-border p-3 hover:bg-accent">
                    <input
                      type="radio"
                      name="issue"
                      value={issue}
                      checked={formData.issue === issue}
                      onChange={handleInputChange}
                      className="h-4 w-4 text-primary"
                    />
                    <span className="ml-3 text-foreground">{issue}</span>
                  </label>
                ))}
              </div>
            </div>
            {validationErrors.issue && <p className="text-sm text-destructive" role="alert">{validationErrors.issue}</p>}

            <div>
              <span className="mb-3 block text-sm font-semibold text-foreground">
                Priority Level
              </span>
              <div className="grid grid-cols-3 gap-3">
                {repairPriorities.map(priority => (
                  <label
                    key={priority.value}
                    className={`p-3 border-2 rounded-lg cursor-pointer transition-all ${
                      formData.priority === priority.value
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="priority"
                      value={priority.value}
                      checked={formData.priority === priority.value}
                      onChange={handleInputChange}
                      className="peer sr-only"
                    />
                    <div className="rounded text-sm font-semibold text-foreground peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-ring">
                      {priority.label}
                    </div>
                  </label>
                ))}
              </div>
              {validationErrors.priority && <p className="mt-2 text-sm text-destructive" role="alert">{validationErrors.priority}</p>}
            </div>
          </div>
        )}

        {/* Step 3: Schedule */}
        {step === 3 && (
          <div className="space-y-4">
            <div>
              <label htmlFor="booking-date" className="mb-2 block text-sm font-semibold text-foreground">
                Preferred Date
              </label>
              <input
                id="booking-date"
                type="date"
                name="date"
                min={getLocalDate()}
                value={formData.date}
                onChange={handleInputChange}
                className="min-h-11 w-full rounded-lg border border-input bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                aria-invalid={Boolean(validationErrors.date)}
                aria-describedby={validationErrors.date ? 'booking-date-error' : undefined}
              />
              {validationErrors.date && <p id="booking-date-error" className="mt-1 text-sm text-destructive" role="alert">{validationErrors.date}</p>}
            </div>
            <div>
              <label htmlFor="booking-time" className="mb-2 block text-sm font-semibold text-foreground">
                Preferred Time
              </label>
              <input
                id="booking-time"
                type="time"
                name="time"
                value={formData.time}
                onChange={handleInputChange}
                className="min-h-11 w-full rounded-lg border border-input bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                aria-invalid={Boolean(validationErrors.time)}
                aria-describedby={validationErrors.time ? 'booking-time-error' : undefined}
              />
              {validationErrors.time && <p id="booking-time-error" className="mt-1 text-sm text-destructive" role="alert">{validationErrors.time}</p>}
            </div>
          </div>
        )}

        {/* Step 4: Personal Information */}
        {step === 4 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="booking-first-name" className="mb-2 block text-sm font-semibold text-foreground">
                  First Name
                </label>
                <input
                  id="booking-first-name"
                  type="text"
                  name="firstName"
                  autoComplete="given-name"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="min-h-11 w-full rounded-lg border border-input bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  aria-invalid={Boolean(validationErrors.firstName)}
                  aria-describedby={validationErrors.firstName ? 'booking-first-name-error' : undefined}
                />
                {validationErrors.firstName && <p id="booking-first-name-error" className="mt-1 text-sm text-destructive" role="alert">{validationErrors.firstName}</p>}
              </div>
              <div>
                <label htmlFor="booking-last-name" className="mb-2 block text-sm font-semibold text-foreground">
                  Last Name
                </label>
                <input
                  id="booking-last-name"
                  type="text"
                  name="lastName"
                  autoComplete="family-name"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="min-h-11 w-full rounded-lg border border-input bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  aria-invalid={Boolean(validationErrors.lastName)}
                  aria-describedby={validationErrors.lastName ? 'booking-last-name-error' : undefined}
                />
                {validationErrors.lastName && <p id="booking-last-name-error" className="mt-1 text-sm text-destructive" role="alert">{validationErrors.lastName}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="booking-email" className="mb-2 block text-sm font-semibold text-foreground">
                Email
              </label>
              <input
                id="booking-email"
                type="email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleInputChange}
                className="min-h-11 w-full rounded-lg border border-input bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                aria-invalid={Boolean(validationErrors.email)}
                aria-describedby={validationErrors.email ? 'booking-email-error' : undefined}
              />
              {validationErrors.email && <p id="booking-email-error" className="mt-1 text-sm text-destructive" role="alert">{validationErrors.email}</p>}
            </div>
            <div>
              <label htmlFor="booking-phone" className="mb-2 block text-sm font-semibold text-foreground">
                Phone
              </label>
              <input
                id="booking-phone"
                type="tel"
                name="phone"
                autoComplete="tel"
                value={formData.phone}
                onChange={handleInputChange}
                className="min-h-11 w-full rounded-lg border border-input bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                aria-invalid={Boolean(validationErrors.phone)}
                aria-describedby={validationErrors.phone ? 'booking-phone-error' : undefined}
              />
              {validationErrors.phone && <p id="booking-phone-error" className="mt-1 text-sm text-destructive" role="alert">{validationErrors.phone}</p>}
            </div>
            <div>
              <label htmlFor="booking-address" className="mb-2 block text-sm font-semibold text-foreground">
                Address <span className="font-normal text-muted-foreground">(optional)</span>
              </label>
              <input
                id="booking-address"
                type="text"
                name="address"
                autoComplete="street-address"
                value={formData.address}
                onChange={handleInputChange}
                className="min-h-11 w-full rounded-lg border border-input bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="123 Main St, City, State"
              />
            </div>
          </div>
        )}

        {/* Step 5: Review */}
        {step === 5 && (
          <div className="space-y-4 rounded-lg bg-muted/40 p-4 sm:p-6">
            <h3 className="mb-4 font-semibold text-foreground">Review your booking</h3>
            <div className="space-y-3 text-sm">
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-muted-foreground">Device type:</span>
                <span className="font-semibold text-foreground">{getSelectedCategory()?.name}</span>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-muted-foreground">Issue:</span>
                <span className="font-semibold text-foreground">{formData.issue}</span>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-muted-foreground">Priority:</span>
                <span className="font-semibold text-foreground">{repairPriorities.find(p => p.value === formData.priority)?.label}</span>
              </div>
              <div className="flex flex-wrap justify-between gap-2 border-t border-border pt-3">
                <span className="text-muted-foreground">Date &amp; time:</span>
                <span className="font-semibold text-foreground">{formatDateTime(formData.date, formData.time)}</span>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-muted-foreground">Name:</span>
                <span className="font-semibold text-foreground">{formData.firstName} {formData.lastName}</span>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-muted-foreground">Email:</span>
                <span className="font-semibold text-foreground">{formData.email}</span>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-muted-foreground">Phone:</span>
                <span className="font-semibold text-foreground">{formData.phone}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      {submitError && <p className="mb-4 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive" role="alert">{submitError}</p>}
      <div className="flex gap-4">
        <button
          type="button"
          onClick={handlePrevStep}
          disabled={step === 1}
          className="min-h-11 flex-1 rounded-lg border border-border px-6 py-3 font-semibold text-foreground transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50"
        >
          ← Previous
        </button>
        {step < steps.length ? (
          <button
            type="button"
            onClick={handleNextStep}
            className="min-h-11 flex-1 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Next →
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting}
            className="min-h-11 flex-1 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Submitting request…' : 'Submit Repair Request'}
          </button>
        )}
      </div>

      {onCancel && (
        <button
          type="button"
          onClick={onCancel}
          className="mt-3 min-h-11 w-full px-6 py-2 font-semibold text-muted-foreground transition-colors hover:text-foreground"
        >
          Cancel
        </button>
      )}
    </div>
  );
};

export default BookingForm;
