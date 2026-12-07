export interface HeroSlide {
  id: string;
  indexLabel: string;
  kicker: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaTarget: string;
}

export interface RoofingService {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  emblem: string;
  photo: string;
  photoAlt: string;
  highlights: string[];
  turnaround: string;
  warranty: string;
  featured?: boolean;
}

export interface RoofingProject {
  id: string;
  title: string;
  category: 'New Roofs' | 'Slate & Tile' | 'Flat Roofs' | 'Commercial';
  location: string;
  scope: string;
  image: string;
  imageAlt: string;
}

export interface WhyChooseReason {
  number: string;
  title: string;
  description: string;
}

export const COMPANY_INFO = {
  name: 'London Elite Roofing Ltd',
  shortName: 'London Elite Roofing',
  phoneDisplay: '07367 932176',
  phoneHref: 'tel:07367932176',
  whatsappHref: 'https://wa.me/447367932176',
  email: 'info@londoneliteroofing.co.uk',
  address: '73 Cobbold Road, NW10 9SU, London',
  logo: './assets/aistudio/logo__2__0e182b5f.png',
  tagline: 'Fully Insured · Free Quotes · Guaranteed Work',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'trusted-london',
    indexLabel: '01',
    kicker: 'Residential & Commercial Roofing · Greater London',
    headline: 'Trusted Roofing Specialists Across London',
    description:
      'Over 15 years delivering precision new roof installations, rapid leak diagnostics, flat roofing systems, and 24/7 emergency call-outs for homes and businesses.',
    image: './assets/aistudio/london-elite-roofing-hero-1920x1080-1_e4e58fe9.webp',
    imageAlt: 'London Elite Roofing specialist installing dark slate tiles overlooking the London skyline',
    ctaLabel: 'Get Free Quote',
    ctaTarget: '#contact',
  },
  {
    id: 'emergency-24-7',
    indexLabel: '02',
    kicker: 'Rapid Call-Out · 24 Hours a Day, 7 Days a Week',
    headline: 'Emergency Roof Repairs & Storm Protection',
    description:
      'Severe weather, slipped tiles, or sudden leaks require immediate attention. Our rapid-response team secures your property fast with watertight, lasting repairs.',
    image: './assets/aistudio/IMG-20260708-WA0454_7f0f9dc5.jpg',
    imageAlt: 'Roofing specialist inspecting slate roof valley and lead flashing on a London home',
    ctaLabel: 'Request Urgent Inspection',
    ctaTarget: '#contact',
  },
  {
    id: 'new-installations',
    indexLabel: '03',
    kicker: 'Natural Slate, Clay Tile & Dormer Construction',
    headline: 'Complete New Roofs Built to Last Decades',
    description:
      'Full strip-and-re-roof installations using breathable membranes, treated battens, dry-ridge ventilation, and premium slate or terracotta tiles.',
    image: './assets/aistudio/154f1dcd-964f-46cd-a3be-f68128d9ed71_a08c83c0.jpeg',
    imageAlt: 'Newly completed natural slate roof and dormer installation on a London property',
    ctaLabel: 'Explore Recent Projects',
    ctaTarget: '#projects',
  },
  {
    id: 'flat-and-guttering',
    indexLabel: '04',
    kicker: 'GRP Fibreglass, EPDM & Roofline Systems',
    headline: 'Weatherproof Flat Roofs & Precision Leadwork',
    description:
      'Seamless liquid and membrane flat roofing paired with custom-dressed lead valleys, chimney flashings, and low-maintenance uPVC fascias, soffits, and guttering.',
    image: './assets/aistudio/unnamed_68731e19.jpg',
    imageAlt: 'Seamless grey flat roof installation with chimney flashing overlooking London terraces',
    ctaLabel: 'View Roofing Services',
    ctaTarget: '#services',
  },
];

export const HERO_METRICS = [
  { value: '15+', label: 'Years In Business', detail: 'London & Home Counties' },
  { value: '50+', label: 'Projects Completed', detail: 'Residential & Commercial' },
  { value: '24/7', label: 'Emergency Call-Out', detail: 'Rapid London Dispatch' },
  { value: '1 Year', label: 'Workmanship Warranty', detail: 'Written Guarantee' },
];

export const SERVICES: RoofingService[] = [
  {
    id: 'new-roof-installations',
    number: '01',
    title: 'New Roof Installations',
    shortTitle: 'New Roofs',
    summary:
      'Complete pitched roof installations for residential homes, extensions, and commercial buildings across London using natural slate, clay, and interlocking concrete tiles.',
    emblem: './assets/aistudio/ChatGPT-Image-11.-Juli-2026-13_23_53_58b3557b.png',
    photo: './assets/aistudio/154f1dcd-964f-46cd-a3be-f68128d9ed71_a08c83c0.jpeg',
    photoAlt: 'New slate roof installation with dormer cladding',
    highlights: [
      'Full strip, breathable felt membrane & tanalised timber battens',
      'Natural Welsh/Spanish slate, plain clay, and modern flat-profile tiles',
      'Dry-ridge & dry-verge mechanical ventilation systems',
      'Full scaffolding coordination and clean site waste removal',
    ],
    turnaround: '4–10 working days depending on roof footprint',
    warranty: 'Manufacturer material warranty + 1-year workmanship guarantee',
    featured: true,
  },
  {
    id: 'roof-repairs',
    number: '02',
    title: 'Roof Repairs & Leak Detection',
    shortTitle: 'Roof Repairs',
    summary:
      'Fast, dependable repair services for roof leaks, slipped or cracked tiles, damaged ridge mortar, storm impact, and preventative structural maintenance.',
    emblem: './assets/aistudio/ChatGPT-Image-11.-Juli-2026-13_18_21_bdf300ff.png',
    photo: './assets/aistudio/IMG-20260708-WA0650-1_ca0b4e5c.jpg',
    photoAlt: 'Repaired terracotta tiled roof and lead valley',
    highlights: [
      'Pinpoint leak tracing around valleys, dormers, and roof lights',
      'Colour-matched tile and natural slate replacements',
      'Ridge tile re-bedding, repointing, and storm wind-uplift fixes',
      'Transparent photographic inspection report before work begins',
    ],
    turnaround: 'Same-day assessment · 1–2 days typical completion',
    warranty: '1-year repair workmanship warranty',
  },
  {
    id: 'flat-roof',
    number: '03',
    title: 'Flat Roofing Systems',
    shortTitle: 'Flat Roofs',
    summary:
      'Specialist flat roof installation, resurfacing, and repairs for extensions, garages, dormers, and commercial roofs built to handle standing water and temperature shifts.',
    emblem: './assets/aistudio/ChatGPT-Image-11.-Juli-2026-13_17_26_5594180e.png',
    photo: './assets/aistudio/unnamed_68731e19.jpg',
    photoAlt: 'Seamless weatherproof flat roof system in London',
    highlights: [
      'Seamless liquid polyurethane, GRP fibreglass & EPDM rubber membranes',
      'Three-layer torch-on high-performance felt systems',
      'Warm-deck PIR thermal insulation upgrades to meet building regs',
      'Clean parapet wall upstands and edge drip trims',
    ],
    turnaround: '2–4 working days',
    warranty: 'Long-life membrane guarantee + workmanship cover',
  },
  {
    id: 'emergency-roofing',
    number: '04',
    title: 'Emergency Roofing 24/7',
    shortTitle: 'Emergency 24/7',
    summary:
      'Roof emergencies happen at any hour. Whether caused by severe storms, fallen branches, or sudden water ingress, our 24/7 team responds rapidly across London.',
    emblem: './assets/aistudio/ChatGPT-Image-11.-Juli-2026-13_16_37_9dcc99ec.png',
    photo: './assets/aistudio/IMG-20260708-WA0454_7f0f9dc5.jpg',
    photoAlt: 'Roofer carrying out urgent valley and slate inspection in wet weather',
    highlights: [
      'Immediate emergency tarpaulin & temporary weatherproofing',
      'Urgent leak containment for active residential & commercial ingress',
      'Storm-damaged tile, flashing, and chimney stack stabilisation',
      'Clear fixed quote provided for permanent follow-up restoration',
    ],
    turnaround: 'Rapid 24/7 London emergency dispatch',
    warranty: 'Immediate make-safe + full repair guarantee',
  },
  {
    id: 'guttering-fascias-soffits',
    number: '05',
    title: 'Fascias, Soffits & Guttering',
    shortTitle: 'Guttering & Fascias',
    summary:
      'Protect brickwork, eaves, and foundations from water damage with precision roofline installation, deep-flow gutter upgrades, fascia replacement, and soffit ventilation.',
    emblem: './assets/aistudio/ChatGPT-Image-11.-Juli-2026-13_19_40_862095b2.png',
    photo: './assets/aistudio/photo-hero-15_a6781e06.jpg',
    photoAlt: 'Pitched roof with fitted brown rainwater guttering and downpipes',
    highlights: [
      'Full replacement uPVC fascias, ventilated soffits & bargeboards',
      'Deep-flow half-round, square-line, and cast-effect guttering',
      'Downpipe realignment, joint resealing & leaf-guard fitting',
      'Rotten rafter-foot inspection and timber repair included',
    ],
    turnaround: '1–3 working days',
    warranty: '1-year installation warranty',
  },
  {
    id: 'leadwork-chimneys',
    number: '06',
    title: 'Leadwork & Chimney Repairs',
    shortTitle: 'Leadwork',
    summary:
      'Expert Code 4 and Code 5 milled leadwork creating durable watertight seals around chimneys, roof valleys, box gutters, and abutment walls, alongside full chimney repointing.',
    emblem: './assets/aistudio/ChatGPT-Image-11.-Juli-2026-13_23_53_58b3557b.png',
    photo: './assets/aistudio/IMG-20260708-WA0593_16ee7059.jpg',
    photoAlt: 'Slate roof ridge, Velux window, and chimney masonry flashing',
    highlights: [
      'Stepped chimney aprons, back gutters, and lead soakers',
      'Lead-lined valley gutters and parapet wall cappings',
      'Chimney stack repointing, flaunching, and cowl installation',
      'Patination oil finish to prevent white carbonate staining',
    ],
    turnaround: '1–3 working days',
    warranty: '1-year workmanship warranty',
  },
];

export const PROJECTS: RoofingProject[] = [
  {
    id: 'wheatsheaf-commercial',
    title: 'The Wheatsheaf Inn Re-Roof & Canopy',
    category: 'Commercial',
    location: 'Greater London',
    scope: 'Complete commercial clay-tile roof refurbishment, chimney brickwork sealing, and timber porch canopy tiling.',
    image: './assets/aistudio/IMG-20260708-WA0447-1_ec81082f.jpg',
    imageAlt: 'The Wheatsheaf Inn commercial pitched roof project completed by London Elite Roofing',
  },
  {
    id: 'dormer-slate-install',
    title: 'Natural Slate & Dormer Cladding',
    category: 'New Roofs',
    location: 'NW10 · Willesden',
    scope: 'Full slate roof replacement with dry-ridge system, slate-hung dormer cheeks, and lead apron flashing.',
    image: './assets/aistudio/154f1dcd-964f-46cd-a3be-f68128d9ed71_a08c83c0.jpeg',
    imageAlt: 'New natural slate roof and dormer installation',
  },
  {
    id: 'velux-ridge-slate',
    title: 'Skylight Integration & Dry Ridge Slate',
    category: 'Slate & Tile',
    location: 'Harrow & Wembley',
    scope: 'Precision natural slate installation with flush roof window flashing and mechanically fixed ridge ventilation.',
    image: './assets/aistudio/IMG-20260708-WA0593_16ee7059.jpg',
    imageAlt: 'Dark slate roof with dry ridge vent and Velux skylight',
  },
  {
    id: 'charcoal-interlocking',
    title: 'Charcoal Flat-Profile Tile Re-Roof',
    category: 'New Roofs',
    location: 'Acton · West London',
    scope: 'New modern charcoal interlocking roof tiles with crisp dry-verge edging and white uPVC fascia upgrade.',
    image: './assets/aistudio/IMG-20260708-WA0569_aca0b6a2.jpg',
    imageAlt: 'Charcoal flat-profile interlocking tile roof installation on scaffold',
  },
  {
    id: 'terracotta-valley',
    title: 'Terracotta Hip & Lead Valley Restoration',
    category: 'Slate & Tile',
    location: 'Richmond',
    scope: 'Red-multi interlocking tiles fitted neatly into a custom-dressed lead valley gutter.',
    image: './assets/aistudio/IMG-20260708-WA0650-1_ca0b4e5c.jpg',
    imageAlt: 'Terracotta tiled roof meeting a dressed lead valley',
  },
  {
    id: 'london-flat-membrane',
    title: 'Liquid-Applied Parapet Flat Roof',
    category: 'Flat Roofs',
    location: 'Central & West London',
    scope: 'Seamless waterproof grey flat roof membrane with dressed chimney flashing and parapet coping.',
    image: './assets/aistudio/unnamed_68731e19.jpg',
    imageAlt: 'Seamless grey flat roof membrane overlooking London terraced houses',
  },
  {
    id: 'heritage-tin-scaffold',
    title: 'Protected Heritage Plain Tile Works',
    category: 'Commercial',
    location: 'London',
    scope: 'Full temporary tin-hat scaffolding enclosure ensuring weather-protected plain tile laying.',
    image: './assets/aistudio/IMG-20260708-WA0421_41ad0bcc.jpg',
    imageAlt: 'Plain tile heritage roof restoration beneath temporary scaffolding roof',
  },
  {
    id: 'brown-profile-ridge',
    title: 'Double-Roman Tile & Dry Hip System',
    category: 'Slate & Tile',
    location: 'Croydon & Bromley',
    scope: 'Weather-tested brown concrete roof tiles with mechanically clamped dry-hip ridge capping.',
    image: './assets/aistudio/IMG-20260708-WA0469_74eea2b6.jpg',
    imageAlt: 'Brown profiled roof tiles with mechanically fixed hip ridge',
  },
];

export const WHY_CHOOSE_REASONS: WhyChooseReason[] = [
  {
    number: '01',
    title: 'Quality Material',
    description:
      'We source high-grade slates, clay tiles, milled lead, and breathable membranes from trusted UK manufacturers for long-lasting protection.',
  },
  {
    number: '02',
    title: 'Accredited Specialists',
    description:
      'Fully insured and experienced London roofing specialists delivering every repair and installation to strict industry standards.',
  },
  {
    number: '03',
    title: 'Trained Workers',
    description:
      'Our skilled in-house team is fully trained to handle complex pitched, flat, and commercial roofs safely and efficiently.',
  },
  {
    number: '04',
    title: 'Time Availability',
    description:
      'Flexible project scheduling alongside 24/7 emergency roofing cover whenever severe weather or leaks strike.',
  },
  {
    number: '05',
    title: 'Quick Response',
    description:
      'Fast site attendance across London with honest inspections, clear photographic evidence, and free no-obligation quotes.',
  },
  {
    number: '06',
    title: '1-Year Warranty',
    description:
      'We stand behind every repair and installation with a written workmanship guarantee for complete peace of mind.',
  },
];

export const COVERAGE_AREAS = [
  'UB6',
  'Harrow',
  'London',
  'Wembley',
  'Richmond',
  'Croydon',
  'Bromley',
  'Greenwich',
  'Lewisham',
  'Bexley',
  'Dartford',
  'Sidcup',
  'St Albans',
  'Acton',
  'Eltham',
  'Woolwich',
];
