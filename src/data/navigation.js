export const COMPANY_INFO = {
  company: 'Contoocook Artesian Well Company',
  brand: 'FORWATER',
  website: 'https://www.forwater.com/',
  phone: '603-428-6060',
  phoneHref: 'tel:6034286060',
  email: 'info@forwater.com',
  emailHref: 'mailto:info@forwater.com',
  address: '524 Weare Road, PO BOX 2036, Henniker, NH 03242',
};

export const ANNOUNCEMENT = {
  text: 'Serving Southern and Central New Hampshire Since 1936',
  linkLabel: '603-428-6060',
  href: 'tel:6034286060',
};

export const PRIMARY_NAV_ITEMS = [
  {
    id: 'home',
    label: 'Home',
    to: '/',
    featuredTitle: 'Contoocook Artesian Well Company',
    featuredDescription:
      'Reliable water well drilling, pump systems, and water treatment across southern and central New Hampshire.',
    columns: [
      {
        heading: 'Overview',
        links: [
          { label: 'Home', to: '/' },
          { label: 'About Us', to: '/about' },
          { label: 'Explore Services', to: '/services' },
        ],
      },
      {
        heading: 'Direct Line',
        links: [
          { label: 'Call 603-428-6060', href: 'tel:6034286060' },
          { label: 'Request Service', to: '/contact' },
        ],
      },
    ],
  },
  {
    id: 'about',
    label: 'About',
    to: '/about',
    featuredTitle: 'Experience That Runs Deep.',
    featuredDescription:
      'Since 1936, Contoocook Artesian Well Company has helped New Hampshire families and businesses access dependable water.',
    columns: [
      {
        heading: 'Company',
        links: [
          { label: 'Discover Our Story', to: '/about' },
          { label: 'Explore Services', to: '/services' },
          { label: 'Contact Us', to: '/contact' },
        ],
      },
    ],
  },
  {
    id: 'services',
    label: 'Services',
    to: '/services',
    featuredTitle: 'Well & Water Solutions',
    featuredDescription:
      'Complete artesian well drilling, pump installation and service, water testing, filtration, and hydrofracturing.',
    columns: [
      {
        heading: 'Core Services',
        links: [
          { label: 'Well Drilling', to: '/services/well-drilling' },
          { label: 'Pump Services', to: '/services/pump-services' },
          {
            label: 'Water Testing & Filtration',
            to: '/services/water-testing-filtration',
          },
          { label: 'Hydrofracturing', to: '/services/hydrofracturing' },
        ],
      },
      {
        heading: 'Support',
        links: [
          { label: 'All Services', to: '/services' },
          { label: 'Request Service', to: '/contact' },
        ],
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    to: '/resources',
    featuredTitle: 'Well Owner Information',
    featuredDescription:
      'Concise guides covering well pressure, submersible pumps, artesian vs. dug wells, and drill site preparation.',
    columns: [
      {
        heading: 'Guides',
        links: [
          { label: 'Low or No Water Pressure?', to: '/resources' },
          { label: 'Is Your Submersible Pump Healthy?', to: '/resources' },
          { label: 'Artesian Well or Dug Well?', to: '/resources' },
          { label: 'Getting Your Drill Site Ready.', to: '/resources' },
        ],
      },
    ],
  },
  {
    id: 'contact',
    label: 'Contact',
    to: '/contact',
    featuredTitle: "Let's Get Your Water Flowing.",
    featuredDescription:
      '524 Weare Road, PO BOX 2036, Henniker, NH 03242 · 603-428-6060 · info@forwater.com',
    columns: [
      {
        heading: 'Henniker Office',
        links: [
          { label: 'Request Service', to: '/contact' },
          { label: 'Call 603-428-6060', href: 'tel:6034286060' },
          { label: 'Email info@forwater.com', href: 'mailto:info@forwater.com' },
        ],
      },
    ],
  },
];

export const HOME_CATEGORIES = [
  {
    id: 'well-drilling',
    label: 'Well Drilling',
    to: '/services/well-drilling',
    count: '01',
  },
  {
    id: 'pump-services',
    label: 'Pump Services',
    to: '/services/pump-services',
    count: '02',
  },
  {
    id: 'water-testing',
    label: 'Water Testing & Filtration',
    to: '/services/water-testing-filtration',
    count: '03',
  },
  {
    id: 'hydrofracturing',
    label: 'Hydrofracturing',
    to: '/services/hydrofracturing',
    count: '04',
  },
  {
    id: 'resources',
    label: 'Resources',
    to: '/resources',
    count: '05',
  },
];
