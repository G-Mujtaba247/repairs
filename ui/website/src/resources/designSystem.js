/**
 * Modern Repairs CMS Design System
 * Color palette, typography, spacing, and component tokens
 */

export const typography = {
  fontFamily: {
    sans: "'Inter', 'Segoe UI', Roboto, sans-serif",
    mono: "'Fira Code', monospace",
  },
  fontSize: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem',// 30px
    '4xl': '2.25rem', // 36px
    '5xl': '3rem',    // 48px
  },
  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeight: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },
};

export const spacing = {
  xs: '0.25rem',  // 4px
  sm: '0.5rem',   // 8px
  md: '1rem',     // 16px
  lg: '1.5rem',   // 24px
  xl: '2rem',     // 32px
  '2xl': '3rem',  // 48px
  '3xl': '4rem',  // 64px
};

export const shadows = {
  xs: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  sm: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
};

export const borderRadius = {
  sm: '0.375rem',   // 6px
  md: '0.5rem',     // 8px
  lg: '0.75rem',    // 12px
  xl: '1rem',       // 16px
  '2xl': '1.5rem',  // 24px
  full: '9999px',
};

export const transitions = {
  fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
  base: '200ms cubic-bezier(0.4, 0, 0.2, 1)',
  slow: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
};

// Device repair categories
export const repairCategories = [
  {
    id: 'mobile',
    name: 'Mobile Phones',
    description: 'iPhone, Android, and other smartphones',
    icon: '📱',
    issues: ['Cracked Screen', 'Battery Replacement', 'Charging Port', 'Speaker Issues', 'Water Damage'],
  },
  {
    id: 'laptop',
    name: 'Laptops & PCs',
    description: 'Desktops, laptops, and peripherals',
    icon: '💻',
    issues: ['Hardware Upgrade', 'Screen Replacement', 'Hard Drive Issues', 'Overheating', 'OS Installation'],
  },
  {
    id: 'tablet',
    name: 'Tablets',
    description: 'iPad, Android tablets, and e-readers',
    icon: '📱',
    issues: ['Screen Repair', 'Battery Issues', 'Software Problems', 'Charging Port'],
  },
  {
    id: 'appliances',
    name: 'Home Appliances',
    description: 'Refrigerators, washers, ovens, microwaves',
    icon: '🍳',
    issues: ['Not Cooling', 'Not Heating', 'Making Noise', 'Leaking Water', 'Error Codes'],
  },
  {
    id: 'gaming',
    name: 'Gaming Consoles',
    description: 'PlayStation, Xbox, Nintendo, and handheld consoles',
    icon: '🎮',
    issues: ['Won’t Power On', 'HDMI Port Repair', 'Overheating', 'Disc Drive Problems', 'Controller Issues'],
  },
  {
    id: 'tv-audio',
    name: 'TVs & Audio',
    description: 'Televisions, speakers, soundbars, and home audio systems',
    icon: '📺',
    issues: ['No Picture', 'No Sound', 'Screen Lines', 'Power Supply Failure', 'Connectivity Problems'],
  },
  {
    id: 'wearables',
    name: 'Smartwatches & Wearables',
    description: 'Smartwatches, fitness trackers, and wearable devices',
    icon: '⌚',
    issues: ['Cracked Display', 'Battery Drain', 'Charging Problems', 'Button Repair', 'Sensor Issues'],
  },
  {
    id: 'cameras',
    name: 'Cameras & Optics',
    description: 'Digital cameras, action cameras, lenses, and drones',
    icon: '📷',
    issues: ['Lens Problems', 'Camera Won’t Turn On', 'Sensor Cleaning', 'Shutter Repair', 'Water Damage'],
  },
  {
    id: 'networking',
    name: 'Printers & Networking',
    description: 'Printers, routers, modems, and network equipment',
    icon: '🖨️',
    issues: ['Printer Jams', 'Print Quality', 'Wi-Fi Issues', 'Router Setup', 'Network Configuration'],
  },
  {
    id: 'tools',
    name: 'Power Tools & Small Devices',
    description: 'Cordless tools, drills, vacuums, and small electronics',
    icon: '🔧',
    issues: ['Not Starting', 'Battery Replacement', 'Motor Failure', 'Switch Repair', 'Excessive Noise'],
  },
];

export const repairPriorities = [
  { value: 'low', label: 'Low priority' },
  { value: 'medium', label: 'Medium priority' },
  { value: 'high', label: 'High priority' },
];

export const bookingStatuses = [
  { value: 'pending', label: 'Pending', variant: 'secondary' },
  { value: 'confirmed', label: 'Confirmed', variant: 'info' },
  { value: 'accepted', label: 'Accepted', variant: 'info' },
  { value: 'processing', label: 'Processing', variant: 'warning' },
  { value: 'in_progress', label: 'In progress', variant: 'warning' },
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

