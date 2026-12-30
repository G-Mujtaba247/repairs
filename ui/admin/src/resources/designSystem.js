/**
 * RepairHub CMS shared domain metadata.
 * Visual tokens live in src/index.css.
 */

export const bookingStatuses = [
  { value: 'pending', label: 'Pending', variant: 'secondary' },
  { value: 'confirmed', label: 'Confirmed', variant: 'info' },
  { value: 'processing', label: 'Processing', variant: 'warning' },
  { value: 'in_progress', label: 'In progress', variant: 'warning' },
  { value: 'accepted', label: 'Accepted', variant: 'info' },
  { value: 'dispatched', label: 'Dispatched', variant: 'info' },
  { value: 'completed', label: 'Completed', variant: 'success' },
  { value: 'rejected', label: 'Rejected', variant: 'destructive' },
  { value: 'cancelled', label: 'Cancelled', variant: 'destructive' },
];

export const getBookingStatusMeta = (status) =>
  bookingStatuses.find((item) => item.value === status) ?? {
    value: status || 'pending',
    label: status ? String(status).replace(/_/g, ' ') : 'Pending',
    variant: 'secondary',
  };

export const repairCategories = [
  { id: 'mobile', name: 'Mobile Phones' },
  { id: 'laptop', name: 'Laptops & PCs' },
  { id: 'tablet', name: 'Tablets' },
  { id: 'appliances', name: 'Home Appliances' },
];
