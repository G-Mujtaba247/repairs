export const brand = {
  name: 'RepairHub',
  description: 'Browse repair categories, search technician profiles, and send a repair request.',
};

export const navigation = [
  { to: '/', label: 'Home', exact: true },
  { to: '/find-technician', label: 'Find Technicians' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export const footerGroups = [
  {
    title: 'Services',
    links: [
      { to: '/find-technician', label: 'Find a technician' },
      { to: '/technician-register', label: 'Become a technician' },
      { to: '/contact', label: 'Request a repair' },
    ],
  },
  {
    title: 'Company',
    links: [
      { to: '/about', label: 'About' },
      { to: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Account',
    links: [{ to: '/auth', label: 'Sign in' }],
  },
];

export const homeContent = {
  hero: {
    title: 'Find the right help for your repair',
    subtitle: 'Browse device categories, compare technician profiles, and send a repair request in one place.',
    primaryAction: 'Find a Technician',
    secondaryAction: 'Browse services',
  },
  services: {
    title: 'What do you need repaired?',
    description: 'Choose a category to see common issues and start a repair request.',
    requestLabel: 'Request this service',
  },
  faqTitle: 'Frequently asked questions',
  finalCta: {
    title: 'Ready to describe your repair?',
    description: 'Start with a repair category and share the details needed for your request.',
    action: 'Request a repair',
  },
  process: {
    title: 'A clear way to get started',
    description: 'Use RepairHub to find service information and submit a repair request.',
    steps: [
      {
        title: 'Choose a category',
        description: 'Browse the device categories and common issues listed on this page.',
      },
      {
        title: 'Review technician profiles',
        description: 'Search the technician directory and review profile details before deciding.',
      },
      {
        title: 'Send a repair request',
        description: 'Share your contact details and describe the repair you need.',
      },
    ],
  },
  faqs: [
    {
      question: 'What types of devices can I browse?',
      answer: 'The available categories are listed on this page. Choose one to see common issues and begin a repair request.',
    },
    {
      question: 'How can I find a technician?',
      answer: 'Open Find Technicians to search the directory and use its available filters.',
    },
    {
      question: 'What happens after I send a repair request?',
      answer: 'Your request is submitted with the details you provide. The response message will confirm whether it was received.',
    },
  ],
};

export const aboutContent = {
  eyebrow: 'About RepairHub',
  title: 'Repair support, made easier to navigate',
  description: 'RepairHub brings repair categories, technician profiles, and service requests together in one place.',
  missionLabel: 'How it works',
  mission: 'Browse the available repair categories, review technician information, and share the details of the service you need.',
};

export const contactContent = {
  title: 'Request repair service',
  description: 'Share your contact details and describe what needs attention.',
  locationTitle: 'Service location',
  submitLabel: 'Send repair request',
};

export const contentToConfirm = [
  'Confirm the service area and whether appointments can be requested outside it.',
  'Confirm supported brands, repair availability, appointment timing, pricing, payment methods, and any warranty terms.',
  'Provide approved company/team names, roles, biographies, and authorized photos if these should appear on the About page.',
  'Provide customer testimonials with permission and attribution if they should appear on the site.',
  'Provide the real social profile URLs for Facebook, Instagram, and LinkedIn, or keep those links hidden.',
  'Provide approved service or product photography if stock images should be replaced with owned assets.',
];
