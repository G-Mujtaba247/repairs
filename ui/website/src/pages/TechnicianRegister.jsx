import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Check, CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import WebLayout from '../layouts/WebLayout';
import { useAuth } from '../context/useAuth';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import Badge from '../components/ui/Badge';
import { repairCategories } from '../resources/designSystem';
import { formatCurrency, formatTime, pluralize } from '../lib/formatters';
import { validateEmail, validatePhone } from '../lib/validations';

const deviceCategoryOptions = repairCategories.map(({ name }) => name);
const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const steps = [
  { number: 1, label: 'Account' },
  { number: 2, label: 'Profile' },
  { number: 3, label: 'Services' },
  { number: 4, label: 'Availability' },
  { number: 5, label: 'Review' },
];

const TechnicianRegister = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    bio: '',
    yearsExperience: '',
    deviceCategories: [],
    availability: [],
    servicesOffered: [],
    profileImage: '',
  });

  const [currentService, setCurrentService] = useState({
    name: '',
    category: '',
    description: '',
    price: '',
    estimatedDuration: '',
  });

  const [currentAvailability, setCurrentAvailability] = useState({
    day: 'Monday',
    from: '09:00',
    to: '17:00',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleCategoryToggle = (category) => {
    setFormData((prev) => ({
      ...prev,
      deviceCategories: prev.deviceCategories.includes(category)
        ? prev.deviceCategories.filter((c) => c !== category)
        : [...prev.deviceCategories, category],
    }));
    if (error) setError('');
  };

  const handleAddService = () => {
    if (!currentService.name.trim() || !currentService.category || !currentService.price) {
      setError('Enter a service name, category, and price before adding.');
      return;
    }
    setFormData((prev) => ({
      ...prev,
      servicesOffered: [
        ...prev.servicesOffered,
        {
          ...currentService,
          name: currentService.name.trim(),
          description: currentService.description.trim(),
          price: Number(currentService.price),
          estimatedDuration: currentService.estimatedDuration.trim(),
        },
      ],
    }));
    setCurrentService({ name: '', category: '', description: '', price: '', estimatedDuration: '' });
    setError('');
  };

  const handleRemoveService = (index) => {
    setFormData((prev) => ({
      ...prev,
      servicesOffered: prev.servicesOffered.filter((_, i) => i !== index),
    }));
  };

  const handleAddAvailability = () => {
    if (!currentAvailability.day || !currentAvailability.from || !currentAvailability.to) {
      setError('Choose a day, start time, and end time.');
      return;
    }
    if (currentAvailability.from >= currentAvailability.to) {
      setError('End time must be after the start time.');
      return;
    }
    setFormData((prev) => ({
      ...prev,
      availability: [...prev.availability, { ...currentAvailability }],
    }));
    setCurrentAvailability({ day: 'Monday', from: '09:00', to: '17:00' });
    setError('');
  };

  const handleRemoveAvailability = (index) => {
    setFormData((prev) => ({
      ...prev,
      availability: prev.availability.filter((_, i) => i !== index),
    }));
  };

  const validateStep = (targetStep = step) => {
    setError('');
    if (targetStep === 1) {
      if (!formData.name.trim() || !formData.email.trim() || !formData.password || !formData.phone.trim()) {
        setError('Complete all required account fields.');
        return false;
      }
      if (!validateEmail(formData.email.trim())) {
        setError('Enter a valid email address.');
        return false;
      }
      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters.');
        return false;
      }
      if (!validatePhone(formData.phone)) {
        setError('Enter a valid phone number.');
        return false;
      }
    } else if (targetStep === 2) {
      if (!formData.bio.trim() || formData.yearsExperience === '' || Number(formData.yearsExperience) < 0 || formData.deviceCategories.length === 0) {
        setError('Add your bio, years of experience, and at least one device category.');
        return false;
      }
    } else if (targetStep === 3) {
      if (formData.servicesOffered.length === 0) {
        setError('Add at least one service to continue.');
        return false;
      }
    } else if (targetStep === 4) {
      if (formData.availability.length === 0) {
        setError('Add at least one availability time slot to continue.');
        return false;
      }
    }
    return true;
  };

  const handleNextStep = () => {
    if (validateStep() && step < steps.length) {
      setStep((s) => s + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep((s) => s - 1);
      setError('');
    }
  };

  const handleSubmit = async () => {
    for (let s = 1; s < steps.length; s += 1) {
      if (!validateStep(s)) {
        setStep(s);
        return;
      }
    }

    setLoading(true);
    setError('');

    try {
      const registerRes = await fetch('/api/v1/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          password: formData.password,
          phone: formData.phone.trim(),
          role: 'technician',
        }),
      });

      const registerData = await registerRes.json();
      if (!registerData.status) {
        setError(registerData.message || 'Registration failed.');
        return;
      }

      const profileRes = await fetch('/api/v1/technicians', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${registerData.token}`,
        },
        body: JSON.stringify({
          bio: formData.bio.trim(),
          yearsExperience: parseInt(formData.yearsExperience, 10) || 0,
          deviceCategories: formData.deviceCategories,
          servicesOffered: formData.servicesOffered,
          availability: formData.availability,
          profileImage: formData.profileImage || null,
        }),
      });

      const profileData = await profileRes.json();
      if (!profileData.status) {
        setError(profileData.message || 'Profile creation failed.');
        return;
      }

      login(registerData.token, registerData.user);
      setSuccess('Registration completed. Your technician profile is pending verification.');
      toast.success('Technician profile submitted for verification.');
      navigate('/technician-dashboard', { replace: true });
    } catch {
      setError('Unable to complete registration right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const progressPercent = (step / steps.length) * 100;

  return (
    <WebLayout>
      <div className="min-h-screen bg-muted/40 px-4 py-10 sm:py-14">
        <div className="mx-auto max-w-3xl space-y-6">
          <div>
            <p className="text-sm font-semibold text-primary">Technician onboarding</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Become a technician
            </h1>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Create your account, list your repair services, and set your availability.
            </p>
          </div>

          {/* Progress indicator */}
          <div className="space-y-3" aria-label="Registration progress">
            <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
              {steps.map((s) => {
                const isDone = step > s.number;
                const isCurrent = step === s.number;
                return (
                  <div
                    key={s.number}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`flex min-w-0 items-center justify-center gap-1 rounded-lg px-1 py-2 text-center text-xs font-semibold transition-colors sm:px-2 ${
                      isCurrent || isDone
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {isDone && <Check className="hidden h-3.5 w-3.5 shrink-0 sm:inline" aria-hidden="true" />}
                    <span className="truncate">{s.label}</span>
                  </div>
                );
              })}
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive" role="alert">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="flex items-start gap-2.5 rounded-xl border border-success/30 bg-success/10 p-4 text-sm text-success" role="status">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{success}</span>
            </div>
          )}

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">
                Step {step} of {steps.length}: {steps[step - 1].label}
              </CardTitle>
              <CardDescription>
                {step === 1 && 'Set up your sign-in and contact details.'}
                {step === 2 && 'Share your experience and the devices you repair.'}
                {step === 3 && 'List the repair services and starting prices you offer.'}
                {step === 4 && 'Add the days and hours you are available for appointments.'}
                {step === 5 && 'Double-check your details before submitting for verification.'}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-5">
              {step === 1 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="tech-name">Full name *</Label>
                    <Input
                      id="tech-name"
                      name="name"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tech-email">Email address *</Label>
                    <Input
                      id="tech-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="you@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tech-password">Password (minimum 6 characters) *</Label>
                    <Input
                      id="tech-password"
                      name="password"
                      type="password"
                      autoComplete="new-password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="Create a password"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tech-phone">Phone number *</Label>
                    <Input
                      id="tech-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="tech-bio">Bio / about you *</Label>
                    <Textarea
                      id="tech-bio"
                      name="bio"
                      rows={4}
                      value={formData.bio}
                      onChange={handleInputChange}
                      placeholder="Describe your repair background, certifications, and specialties…"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tech-years">Years of experience *</Label>
                    <Input
                      id="tech-years"
                      name="yearsExperience"
                      type="number"
                      min="0"
                      value={formData.yearsExperience}
                      onChange={handleInputChange}
                      placeholder="e.g. 5"
                    />
                  </div>
                  <div className="space-y-2.5">
                    <span className="block text-sm font-medium text-foreground">
                      Device categories (select at least one) *
                    </span>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {deviceCategoryOptions.map((cat) => {
                        const checked = formData.deviceCategories.includes(cat);
                        return (
                          <label
                            key={cat}
                            className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border-2 px-3.5 py-2.5 text-sm font-medium transition-colors ${
                              checked
                                ? 'border-primary bg-primary/10 text-foreground'
                                : 'border-border bg-background text-foreground hover:border-primary/50'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => handleCategoryToggle(cat)}
                              className="h-4 w-4 accent-primary"
                            />
                            <span>{cat}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div className="space-y-4 rounded-xl border border-border bg-muted/40 p-4 sm:p-5">
                    <h2 className="text-sm font-semibold text-foreground">Add a service</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="svc-name">Service name *</Label>
                        <Input
                          id="svc-name"
                          value={currentService.name}
                          onChange={(e) => setCurrentService({ ...currentService, name: e.target.value })}
                          placeholder="e.g. Screen replacement"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="svc-category">Category *</Label>
                        <select
                          id="svc-category"
                          value={currentService.category}
                          onChange={(e) => setCurrentService({ ...currentService, category: e.target.value })}
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <option value="">Select a category</option>
                          {formData.deviceCategories.map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="svc-desc">Description</Label>
                      <Textarea
                        id="svc-desc"
                        rows={2}
                        value={currentService.description}
                        onChange={(e) => setCurrentService({ ...currentService, description: e.target.value })}
                        placeholder="Briefly describe what is included…"
                      />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="svc-price">Starting price ($) *</Label>
                        <Input
                          id="svc-price"
                          type="number"
                          min="0"
                          step="0.01"
                          value={currentService.price}
                          onChange={(e) => setCurrentService({ ...currentService, price: e.target.value })}
                          placeholder="49.99"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="svc-duration">Estimated duration</Label>
                        <Input
                          id="svc-duration"
                          value={currentService.estimatedDuration}
                          onChange={(e) => setCurrentService({ ...currentService, estimatedDuration: e.target.value })}
                          placeholder="e.g. 1–2 hours"
                        />
                      </div>
                    </div>
                    <Button type="button" onClick={handleAddService} className="w-full">
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      Add service
                    </Button>
                  </div>

                  {formData.servicesOffered.length > 0 && (
                    <div className="space-y-2.5">
                      <h2 className="text-sm font-semibold text-foreground">
                        Added services ({formData.servicesOffered.length})
                      </h2>
                      {formData.servicesOffered.map((svc, idx) => (
                        <div
                          key={`${svc.name}-${idx}`}
                          className="flex items-start justify-between gap-3 rounded-lg border border-border bg-card p-4"
                        >
                          <div className="min-w-0">
                            <p className="font-semibold text-foreground">{svc.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {svc.category} · {formatCurrency(svc.price)}
                              {svc.estimatedDuration ? ` · ${svc.estimatedDuration}` : ''}
                            </p>
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="shrink-0 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                            aria-label={`Remove service ${svc.name}`}
                            onClick={() => handleRemoveService(idx)}
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6">
                  <div className="space-y-4 rounded-xl border border-border bg-muted/40 p-4 sm:p-5">
                    <h2 className="text-sm font-semibold text-foreground">Add a time slot</h2>
                    <div className="space-y-2">
                      <Label htmlFor="avail-day">Day *</Label>
                      <select
                        id="avail-day"
                        value={currentAvailability.day}
                        onChange={(e) => setCurrentAvailability({ ...currentAvailability, day: e.target.value })}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {daysOfWeek.map((day) => (
                          <option key={day} value={day}>{day}</option>
                        ))}
                      </select>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="avail-from">From *</Label>
                        <Input
                          id="avail-from"
                          type="time"
                          value={currentAvailability.from}
                          onChange={(e) => setCurrentAvailability({ ...currentAvailability, from: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="avail-to">To *</Label>
                        <Input
                          id="avail-to"
                          type="time"
                          value={currentAvailability.to}
                          onChange={(e) => setCurrentAvailability({ ...currentAvailability, to: e.target.value })}
                        />
                      </div>
                    </div>
                    <Button type="button" onClick={handleAddAvailability} className="w-full">
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      Add time slot
                    </Button>
                  </div>

                  {formData.availability.length > 0 && (
                    <div className="space-y-2.5">
                      <h2 className="text-sm font-semibold text-foreground">
                        Your availability ({formData.availability.length})
                      </h2>
                      {formData.availability.map((slot, idx) => (
                        <div
                          key={`${slot.day}-${slot.from}-${idx}`}
                          className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card p-3.5"
                        >
                          <div>
                            <p className="font-semibold text-foreground">{slot.day}</p>
                            <p className="text-sm text-muted-foreground">
                              {formatTime(slot.from)} – {formatTime(slot.to)}
                            </p>
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="shrink-0 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                            aria-label={`Remove availability for ${slot.day}`}
                            onClick={() => handleRemoveAvailability(idx)}
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {step === 5 && (
                <div className="space-y-6">
                  <section className="space-y-3">
                    <h2 className="text-sm font-semibold text-primary">Account</h2>
                    <div className="grid gap-3 rounded-lg bg-muted/40 p-4 text-sm sm:grid-cols-3">
                      <div>
                        <p className="text-muted-foreground">Name</p>
                        <p className="font-semibold text-foreground">{formData.name}</p>
                      </div>
                      <div className="min-w-0">
                        <p className="text-muted-foreground">Email</p>
                        <p className="truncate font-semibold text-foreground">{formData.email}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Phone</p>
                        <p className="font-semibold text-foreground">{formData.phone}</p>
                      </div>
                    </div>
                  </section>

                  <section className="space-y-3">
                    <h2 className="text-sm font-semibold text-primary">Profile</h2>
                    <div className="space-y-3 rounded-lg bg-muted/40 p-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Bio</p>
                        <p className="font-medium text-foreground">{formData.bio}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Experience</p>
                        <p className="font-semibold text-foreground">{pluralize(formData.yearsExperience, 'year')}</p>
                      </div>
                      <div>
                        <p className="mb-1.5 text-muted-foreground">Categories</p>
                        <div className="flex flex-wrap gap-1.5">
                          {formData.deviceCategories.map((cat) => (
                            <Badge key={cat} variant="default">{cat}</Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </section>

                  <section className="space-y-3">
                    <h2 className="text-sm font-semibold text-primary">
                      Services ({formData.servicesOffered.length})
                    </h2>
                    <div className="space-y-2">
                      {formData.servicesOffered.map((svc, idx) => (
                        <div key={`${svc.name}-${idx}`} className="rounded-lg bg-muted/40 p-3.5 text-sm">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-semibold text-foreground">{svc.name}</span>
                            <span className="font-semibold text-primary">{formatCurrency(svc.price)}</span>
                          </div>
                          <p className="mt-0.5 text-muted-foreground">
                            {svc.category}
                            {svc.estimatedDuration ? ` · ${svc.estimatedDuration}` : ''}
                          </p>
                          {svc.description && <p className="mt-1 text-muted-foreground">{svc.description}</p>}
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="space-y-3">
                    <h2 className="text-sm font-semibold text-primary">
                      Availability ({formData.availability.length})
                    </h2>
                    <div className="space-y-1.5 rounded-lg bg-muted/40 p-4 text-sm">
                      {formData.availability.map((slot, idx) => (
                        <div key={`${slot.day}-${slot.from}-${idx}`} className="flex justify-between gap-2">
                          <span className="font-medium text-foreground">{slot.day}</span>
                          <span className="text-muted-foreground">
                            {formatTime(slot.from)} – {formatTime(slot.to)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={handlePrevStep}
              disabled={step === 1 || loading}
            >
              Previous
            </Button>

            {step < steps.length ? (
              <Button type="button" size="lg" onClick={handleNextStep}>
                Next step
              </Button>
            ) : (
              <Button type="button" size="lg" loading={loading} onClick={handleSubmit}>
                {loading ? 'Submitting…' : 'Complete registration'}
              </Button>
            )}
          </div>
        </div>
      </div>
    </WebLayout>
  );
};

export default TechnicianRegister;
