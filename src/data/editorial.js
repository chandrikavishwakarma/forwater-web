export const EDITORIAL_SECTIONS = {
  hero: {
    eyebrow: 'Contoocook Artesian Well Company',
    title: 'Water Beneath. Confidence Above.',
    description:
      'Reliable water well drilling, pump systems, and water treatment solutions for homes and businesses across New Hampshire.',
    ctaLabel: 'Explore Services',
    ctaTo: '/services',
    secondaryCtaLabel: 'Request Service',
    secondaryCtaTo: '/contact',
    image: '/images/water-well-drilling.jpg',
    imageAlt:
      'Water-well drilling rig truck positioned on a rural property preparing to drill a deep well',
  },
  featuredCollection: {
    eyebrow: 'Main Services',
    title: 'Water Well & Pump Services',
    description:
      'Professional artesian well drilling, pump systems, water testing, filtration, and hydrofracturing across southern and central New Hampshire.',
  },
  featuredBanner: {
    eyebrow: 'Company Introduction',
    title: 'Experience That Runs Deep.',
    description:
      'Since 1936, Contoocook Artesian Well Company has helped New Hampshire families and businesses access dependable water.',
    ctaLabel: 'Discover Our Story',
    ctaTo: '/about',
    image: '/images/contoocook-river.jpg',
    imageAlt: 'Contoocook River flowing through forested New Hampshire banks',
  },
  fullWidthStory: {
    eyebrow: 'Why ForWater',
    title: 'Why ForWater',
    points: [
      'Serving New Hampshire Since 1936.',
      'Water Well License #1.',
      'Experienced Drilling Professionals.',
      'Pump Service Available Seven Days a Week.',
    ],
    ctaLabel: 'Request Service',
    ctaTo: '/contact',
    image: '/images/drilling-rig.jpg',
    imageAlt: 'Drilling specialist operating a water well borehole rig',
  },
  incenseCollection: {
    eyebrow: 'Pump Services',
    title: 'Dependable Water Flow & Pressure',
    description:
      'Installation, replacement, and troubleshooting for residential submersible pumps, pressure tanks, and control assemblies.',
    image: '/images/contoocook-company.jpg',
    imageAlt:
      'Historic 1930s water well drilling equipment representing Contoocook Artesian Well heritage',
  },
  lifestylePet: {
    eyebrow: 'Emergency Service',
    title: 'No Water? No Problem!',
    description:
      'Experiencing low water pressure or no water? Our team provides well pump service seven days a week.',
    ctaLabel: 'Call 603-428-6060',
    ctaHref: 'tel:6034286060',
    image: '/images/well-pressure-vessel.jpg',
    imageAlt: 'Well pressure tank vessel and electrical pressure switches',
  },
  designObjects: {
    eyebrow: 'Service Area',
    title: 'Southern and Central New Hampshire',
    description:
      'Based in Henniker, New Hampshire, our drilling rigs and pump technicians serve surrounding communities with dependable water solutions.',
    ctaLabel: 'Contact Us',
    ctaTo: '/contact',
    image: '/images/henniker-nh.jpg',
    imageAlt: 'Historic covered bridge in Henniker, New Hampshire',
  },
  customerAssistance: {
    eyebrow: 'Contact',
    title: "Let's Get Your Water Flowing.",
    description:
      'Contact Contoocook Artesian Well Company for well drilling estimates, pump service, water testing, or hydrofracturing consultations.',
    ctaLabel: 'Request Service',
    ctaTo: '/contact',
    image: '/images/new-hampshire-landscape.jpg',
    imageAlt: 'Aerial view of a southern New Hampshire community and wooded hills',
  },
};

export const RECOMMENDED_READING = [
  {
    id: 'low-no-water-pressure',
    category: 'Pump Troubleshooting',
    title: 'Low or No Water Pressure?',
    duration: 'Resource',
    excerpt:
      'Common causes behind sudden drops in pressure or loss of water, including tripped breakers, pressure switches, and tank wear.',
    image: '/images/water-pressure-tank.jpg',
    imageAlt: 'Copper well manifold with pressure switch and gauge',
  },
  {
    id: 'submersible-pump-healthy',
    category: 'Pump Systems',
    title: 'Is Your Submersible Pump Healthy?',
    duration: 'Resource',
    excerpt:
      'Early signs to watch for—such as rapid cycling, fluctuating pressure, or unusual electrical draw—and when to schedule service.',
    image: '/images/submersible-pump.jpg',
    imageAlt: 'Technician connecting and inspecting a submersible water pump',
  },
  {
    id: 'artesian-or-dug-well',
    category: 'Well Construction',
    title: 'Artesian Well or Dug Well?',
    duration: 'Resource',
    excerpt:
      'How deep cased bedrock artesian wells differ from shallow dug wells in depth, seasonal reliability, and surface protection.',
    image: '/images/dug-well.jpg',
    imageAlt: 'Stone-lined shallow dug well opening',
  },
  {
    id: 'getting-drill-site-ready',
    category: 'Site Preparation',
    title: 'Getting Your Drill Site Ready.',
    duration: 'Resource',
    excerpt:
      'Key access, overhead clearance, utility marking, and setback steps to prepare your property before the drilling rig arrives.',
    image: '/images/new-hampshire-landscape.jpg',
    imageAlt: 'New Hampshire residential countryside property',
  },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Services',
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
    title: 'Company',
    links: [
      { label: 'Home', to: '/' },
      { label: 'About Us', to: '/about' },
      { label: 'Explore Services', to: '/services' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Low or No Water Pressure?', to: '/resources' },
      { label: 'Is Your Submersible Pump Healthy?', to: '/resources' },
      { label: 'Artesian Well or Dug Well?', to: '/resources' },
      { label: 'Getting Your Drill Site Ready.', to: '/resources' },
    ],
  },
];

export const REGIONS = [
  'Henniker, NH',
  'Concord, NH',
  'Manchester, NH',
  'Southern & Central NH',
];
