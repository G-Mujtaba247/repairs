import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Wrench, Eye, EyeOff, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../context/useAuth';
import ThemeToggle from '../components/ui/ThemeToggle';

const Auth = () => {
  const navigate  = useNavigate();
  const location  = useLocation();
  const { login } = useAuth();

  const [mode, setMode]       = useState('login');
  const [showPw, setShowPw]   = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const [form, setForm]       = useState({ name: '', email: '', password: '', phone: '' });

  // After login, go back to where the user was trying to go (ProtectedRoute sets this)
  const from = location.state?.from?.pathname || (mode === 'login' ? '/customer-dashboard' : '/customer-dashboard');

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const submit = async (e) => {
    e.preventDefault();
    setError('');

    // Basic client-side validation
    if (!form.email || !form.password) {
      setError('Email and password are required.');
      return;
    }
    if (mode === 'register' && !form.name.trim()) {
      setError('Full name is required.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      const res  = await fetch(`/api/v1/auth/${mode}`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ ...form, role: 'customer' }),
      });
      const data = await res.json();

      if (!data.status) throw new Error(data.message || 'Authentication failed');

      login(data.token, data.user);
      toast.success(mode === 'login' ? 'Welcome back!' : 'Account created successfully!');
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setMode(m => (m === 'login' ? 'register' : 'login'));
    setError('');
    setForm({ name: '', email: '', password: '', phone: '' });
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-muted/50 px-4 py-12">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 text-center">
          <Link to="/" className="group inline-flex min-h-11 items-center gap-2">
            <div className="rounded-lg bg-primary p-2 text-primary-foreground transition-colors group-hover:bg-primary/90">
              <Wrench className="h-5 w-5" aria-hidden="true" />
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">RepairHub</span>
          </Link>
        </div>

        <form
          onSubmit={submit}
          className="bg-card  border border-border  rounded-2xl p-8 shadow-sm space-y-5"
        >
          <div>
            <p className="text-primary font-semibold text-sm">Customer portal</p>
            <h1 className="text-3xl font-bold text-foreground  mt-1">
              {mode === 'login' ? 'Welcome back' : 'Create your account'}
            </h1>
            <p className="text-muted-foreground  text-sm mt-1">
              {mode === 'login'
                ? 'Sign in to manage your repair bookings.'
                : 'Join RepairHub and book your first repair today.'}
            </p>
          </div>

          {/* Error banner */}
          {error && (
            <p className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive" role="alert">
              {error}
            </p>
          )}

          {/* Name field (register only) */}
          {mode === 'register' && (
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-sm font-medium text-foreground">
                Full name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                className="min-h-11 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          )}

          {/* Email */}
          <div className="space-y-1">
            <label htmlFor="email" className="text-sm font-medium text-foreground ">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              className="w-full border border-border  rounded-lg px-4 py-3 text-sm bg-card  text-foreground  placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          {/* Password */}
          <div className="space-y-1">
            <label htmlFor="password" className="text-sm font-medium text-foreground ">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPw ? 'text' : 'password'}
                required
                minLength={6}
                placeholder="At least 6 characters"
                value={form.password}
                onChange={handleChange}
                className="w-full border border-border  rounded-lg px-4 py-3 pr-10 text-sm bg-card  text-foreground  placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <button
                type="button"
                onClick={() => setShowPw(v => !v)}
                aria-label={showPw ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Phone (register only) */}
          {mode === 'register' && (
            <div className="space-y-1">
              <label htmlFor="phone" className="text-sm font-medium text-foreground ">
                Phone <span className="text-muted-foreground">(optional)</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+1 (555) 000-0000"
                value={form.phone}
                onChange={handleChange}
                className="w-full border border-border  rounded-lg px-4 py-3 text-sm bg-card  text-foreground  placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 active:translate-y-px disabled:opacity-60"
          >
            {loading && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
            {loading ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}
          </button>

          {/* Mode toggle */}
          <button
            type="button"
            onClick={toggleMode}
            className="min-h-11 w-full text-sm text-primary hover:underline"
          >
            {mode === 'login'
              ? "New customer? Create an account"
              : "Already have an account? Sign in"}
          </button>

          {/* Technician link */}
          <p className="text-center text-xs text-muted-foreground ">
            Are you a technician?{' '}
            <Link to="/technician-register" className="inline-flex min-h-11 items-center text-primary hover:underline">
              Register here
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
};

export default Auth;
