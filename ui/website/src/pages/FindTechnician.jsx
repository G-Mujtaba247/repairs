import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search, SlidersHorizontal, Star, Wrench, RotateCcw,
  ChevronRight, AlertCircle, X, CheckCircle2
} from 'lucide-react';
import WebLayout from '../layouts/WebLayout';
import Badge from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';
import { Button } from '../components/ui/button';
import { formatCurrency, pluralize } from '../lib/formatters';
import { repairCategories } from '../resources/designSystem';

// ── Constants ─────────────────────────────────────────────────────────────────
const DEVICE_CATEGORIES = repairCategories.map(({ name }) => name);

const RATING_OPTIONS = [
  { value: 0,   label: 'All ratings' },
  { value: 4.5, label: '4.5+ ★' },
  { value: 4,   label: '4+ ★' },
  { value: 3.5, label: '3.5+ ★' },
];

// ── Sub-components ────────────────────────────────────────────────────────────

const StarRating = ({ rating, size = 14 }) => (
  <div className="flex items-center gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map(i => (
      <Star
        key={i}
        size={size}
        className={i <= Math.floor(rating) ? 'text-warning fill-warning' : 'text-muted-foreground'}
        aria-hidden="true"
      />
    ))}
  </div>
);

const TechnicianSkeleton = () => (
  <div className="bg-card  border border-border  rounded-xl overflow-hidden animate-pulse">
    <div className="h-48 bg-muted " />
    <div className="p-5 space-y-3">
      <div className="h-5 bg-muted  rounded w-2/3" />
      <div className="h-4 bg-muted  rounded w-1/2" />
      <div className="h-3 bg-muted  rounded w-3/4" />
      <div className="h-10 bg-muted  rounded mt-4" />
    </div>
  </div>
);

const TechnicianCard = ({ technician, onViewProfile }) => {
  const minPrice = technician.servicesOffered?.length
    ? Math.min(...technician.servicesOffered.map(s => s.price))
    : null;

  return (
    <article className="group bg-card  border border-border  rounded-xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
      {/* Profile image */}
      <div className="relative h-48 bg-primary/10  flex items-center justify-center overflow-hidden">
        {technician.profileImage ? (
          <img
            src={technician.profileImage}
            alt={`${technician.userId?.name ?? 'Technician'} profile`}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <Wrench className="text-primary " size={48} />
        )}
        {technician.verificationStatus === 'verified' && (
          <Badge variant="default" className="absolute right-3 top-3 bg-primary text-primary-foreground shadow-sm">
            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
            Verified
          </Badge>
        )}
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        <div>
          <h3 className="font-bold text-foreground  text-lg leading-tight">
            {technician.userId?.name ?? 'Technician'}
          </h3>
          <p className="text-sm text-muted-foreground">
            {pluralize(technician.yearsExperience, 'year')} experience
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <StarRating rating={technician.rating} />
          <span className="text-sm text-muted-foreground">
            {technician.rating?.toFixed(1)} ({pluralize(technician.reviewCount, 'review')})
          </span>
        </div>

        {/* Bio */}
        {technician.bio && (
          <p className="text-sm text-muted-foreground  line-clamp-2">
            {technician.bio}
          </p>
        )}

        {/* Category tags */}
        <div className="flex flex-wrap gap-1.5">
          {technician.deviceCategories?.slice(0, 3).map(cat => (
            <span
              key={cat}
              className="px-2 py-0.5 bg-primary/10  text-primary  text-xs font-medium rounded-full border border-primary "
            >
              {cat}
            </span>
          ))}
          {technician.deviceCategories?.length > 3 && (
            <span className="px-2 py-0.5 bg-muted  text-muted-foreground  text-xs rounded-full">
              +{technician.deviceCategories.length - 3}
            </span>
          )}
        </div>

        {/* Price */}
        {minPrice !== null && (
          <p className="text-sm font-semibold text-foreground">
            From <span className="text-primary">{formatCurrency(minPrice)}</span>
          </p>
        )}

        <button
          type="button"
          onClick={() => onViewProfile(technician._id)}
          className="mt-2 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 active:translate-y-px"
          aria-label={`View ${technician.userId?.name ?? 'technician'}'s profile`}
        >
          View profile
          <ChevronRight size={15} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
};

// ── Main Page ─────────────────────────────────────────────────────────────────
const FindTechnician = () => {
  const navigate = useNavigate();

  const [technicians, setTechnicians] = useState([]);
  const [loading,     setLoading]     = useState(false);
  const [error,       setError]       = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState({
    category:    '',
    minRating:   0,
    searchQuery: '',
    maxPrice:    '',
  });

  const fetchTechnicians = useCallback(async (activeFilters = filters) => {
    setLoading(true);
    setError('');

    try {
      const params = new URLSearchParams({ verified: 'true' });
      if (activeFilters.category)    params.set('category',  activeFilters.category);
      if (activeFilters.minRating > 0) params.set('rating',  String(activeFilters.minRating));
      if (activeFilters.searchQuery) params.set('query',     activeFilters.searchQuery);
      if (activeFilters.maxPrice)    params.set('maxPrice',  activeFilters.maxPrice);

      const res  = await fetch(`/api/v1/technicians?${params}`);
      const data = await res.json();

      if (data.status) {
        setTechnicians(data.technicians ?? []);
      } else {
        setError(data.message ?? 'Failed to load technicians');
      }
    } catch {
      setError('Network error — please try again.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchTechnicians();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFilterChange = (key, value) =>
    setFilters(prev => ({ ...prev, [key]: value }));

  const handleSearch = (e) => {
    e.preventDefault();
    fetchTechnicians(filters);
  };

  const handleReset = () => {
    const reset = { category: '', minRating: 0, searchQuery: '', maxPrice: '' };
    setFilters(reset);
    fetchTechnicians(reset);
  };

  const hasActiveFilters = filters.category || filters.minRating > 0 || filters.searchQuery || filters.maxPrice;

  return (
    <WebLayout>
      {/* Page hero */}
      <section className="bg-primary px-4 py-14 text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Find Expert Technicians
          </h1>
          <p className="mx-auto max-w-xl text-lg text-primary-foreground/85">
            Connect with verified professionals for all your repair needs.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-6 px-4 py-10">

        {/* Search bar */}
        <form onSubmit={handleSearch} className="flex gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              placeholder="Search by name, skill, or service…"
              value={filters.searchQuery}
              onChange={e => handleFilterChange('searchQuery', e.target.value)}
              className="w-full pl-9 pr-4 py-3 border border-border  rounded-lg bg-card  text-foreground  placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              aria-label="Search technicians"
            />
          </div>
          <button
            type="submit"
            className="min-h-11 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Search
          </button>
          <button
            type="button"
            onClick={() => setShowFilters(v => !v)}
            aria-expanded={showFilters}
            className={`flex min-h-11 items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
              showFilters || hasActiveFilters
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-border bg-card text-foreground hover:border-primary'
            }`}
          >
            <SlidersHorizontal size={15} aria-hidden="true" />
            <span className="hidden sm:inline">Filters</span>
            {hasActiveFilters && (
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">!</span>
            )}
          </button>
        </form>

        {/* Filter panel */}
        {showFilters && (
          <div className="bg-card  border border-border  rounded-xl p-5">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Category */}
              <div className="space-y-1.5">
                <label htmlFor="filter-category" className="text-sm font-medium text-foreground">
                  Device category
                </label>
                <select
                  id="filter-category"
                  value={filters.category}
                  onChange={e => handleFilterChange('category', e.target.value)}
                  className="w-full border border-border  rounded-lg px-3 py-2.5 bg-card  text-foreground  text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">All categories</option>
                  {DEVICE_CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Min rating */}
              <div className="space-y-1.5">
                <label htmlFor="filter-rating" className="text-sm font-medium text-foreground">
                  Minimum rating
                </label>
                <select
                  id="filter-rating"
                  value={filters.minRating}
                  onChange={e => handleFilterChange('minRating', parseFloat(e.target.value))}
                  className="w-full border border-border  rounded-lg px-3 py-2.5 bg-card  text-foreground  text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {RATING_OPTIONS.map(r => (
                    <option key={r.value} value={r.value}>{r.label}</option>
                  ))}
                </select>
              </div>

              {/* Max price */}
              <div className="space-y-1.5">
                <label htmlFor="filter-max-price" className="text-sm font-medium text-foreground">
                  Max price per service ($)
                </label>
                <input
                  id="filter-max-price"
                  type="number"
                  min="0"
                  placeholder="e.g. 100"
                  value={filters.maxPrice}
                  onChange={e => handleFilterChange('maxPrice', e.target.value)}
                  className="w-full border border-border  rounded-lg px-3 py-2.5 bg-card  text-foreground  text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              {/* Reset */}
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full flex items-center justify-center gap-2 py-2.5 border border-border  rounded-lg text-sm font-medium text-foreground  hover:bg-muted  transition-colors"
                >
                  <RotateCcw size={14} />
                  Reset filters
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Result info bar */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>
            {loading ? 'Searching…' : `${pluralize(technicians.length, 'technician')} found`}
          </span>
          {hasActiveFilters && !loading && (
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-1 text-primary hover:underline"
            >
              <X size={12} aria-hidden="true" /> Clear filters
            </button>
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive sm:flex-row sm:items-center" role="alert">
            <div className="flex items-start gap-2.5">
              <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
            <Button type="button" variant="outline" size="sm" onClick={() => fetchTechnicians(filters)}>
              Try again
            </Button>
          </div>
        )}

        {/* Skeleton grid */}
        {loading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {[1,2,3,4].map(i => <TechnicianSkeleton key={i} />)}
          </div>
        )}

        {/* Technician grid */}
        {!loading && technicians.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {technicians.map(tech => (
              <TechnicianCard
                key={tech._id}
                technician={tech}
                onViewProfile={id => navigate(`/technician-profile/${id}`)}
              />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && technicians.length === 0 && !error && (
          <EmptyState
            icon={<Search className="h-6 w-6" />}
            title="No technicians found"
            description="Try adjusting your filters or search term to find the right technician."
            action={
              <Button type="button" onClick={handleReset}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Clear all filters
              </Button>
            }
          />
        )}

      </div>
    </WebLayout>
  );
};

export default FindTechnician;
