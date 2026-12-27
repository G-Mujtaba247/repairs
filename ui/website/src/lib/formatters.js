/**
 * Consistent formatting helpers for dates, times, currency, numbers, and pluralization.
 */

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
});

const integerFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 0,
});

export function formatCurrency(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return '$0';
  return Number.isInteger(num)
    ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(num)
    : currencyFormatter.format(num);
}

export function formatNumber(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return '0';
  return integerFormatter.format(num);
}

export function formatDate(value, options = { month: 'short', day: 'numeric', year: 'numeric' }) {
  if (!value) return '—';
  // Parse YYYY-MM-DD as local date to avoid timezone day shift
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value));
  const date = isoMatch
    ? new Date(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3]))
    : new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString('en-US', options);
}

export function formatTime(value) {
  if (!value) return '—';
  const match = /^(\d{1,2}):(\d{2})/.exec(String(value).trim());
  if (!match) return String(value);
  const hours = Number(match[1]);
  const minutes = match[2];
  if (Number.isNaN(hours)) return String(value);
  const suffix = hours >= 12 ? 'PM' : 'AM';
  const displayHour = hours % 12 === 0 ? 12 : hours % 12;
  return `${displayHour}:${minutes} ${suffix}`;
}

export function formatDateTime(dateValue, timeValue) {
  if (!dateValue && !timeValue) return '—';
  if (!timeValue) return formatDate(dateValue);
  if (!dateValue) return formatTime(timeValue);
  return `${formatDate(dateValue)} at ${formatTime(timeValue)}`;
}

export function pluralize(count, singular, plural = `${singular}s`) {
  const n = Number(count) || 0;
  return `${formatNumber(n)} ${n === 1 ? singular : plural}`;
}
