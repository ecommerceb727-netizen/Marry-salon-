export interface SalonService {
  id: string;
  number: string;
  category: 'Hair' | 'Makeup' | 'Skincare' | 'Lashes & Brows' | 'Nails & Spa';
  name: string;
  tagline: string;
  description: string;
  benefits: string[];
  duration: string;
  durationMinutes: number;
  price: number;
  image: string;
  featured?: boolean;
}

export interface SalonSpecialist {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  bio: string;
  image: string;
  accentNote: string;
}

export interface SpecialOffer {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  validThrough: string;
  serviceId: string;
  image: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  subtitle: string;
  duration: string;
  price: number;
  savingsNote: string;
  includes: string[];
  primaryServiceId: string;
  featured?: boolean;
}

export interface TransformationCase {
  id: string;
  title: string;
  category: string;
  specialist: string;
  duration: string;
  beforeNote: string;
  afterNote: string;
  image: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  occasion: string;
  serviceName: string;
  quote: string;
  outcome: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface EditorialVideo {
  id: string;
  title: string;
  duration: string;
  topic: string;
  summary: string;
  steps: string[];
  thumbnail: string;
}

export const IMAGES = {
  introPortrait: '/src/assets/images/intro_atelier_portrait_1796454318690.jpg',
  heroInterior: '/src/assets/images/hero_salon_interior_1796454320223.jpg',
  facialRitual: '/src/assets/images/service_facial_ritual_1796454322257.jpg',
  bridalGlam: '/src/assets/images/service_bridal_glam_1796454320833.jpg',
  hairAtelier: '/src/assets/images/service_hair_atelier_1796454320306.jpg',
  leadDirector: '/src/assets/images/specialist_lead_director_1796454320699.jpg',
} as const;

export const TIME_SLOTS = [
  '09:30',
  '11:00',
  '12:30',
  '14:00',
  '15:30',
  '17:00',
  '18:30',
] as const;

export const SALON_SERVICES: SalonService[] = [
  {
    id: 'hair-styling',
    number: '01',
    category: 'Hair',
    name: 'Couture Hair Styling & Silk Ritual',
    tagline: 'Weightless volume, mirror shine, and architectural movement.',
    description:
      'Begins with a microscopic scalp analysis and warm camellia oil massage, followed by a tailored precision cut or signature tension blowout finished with cold-pressed silk mist.',
    benefits: [
      'Micro-mist hydration infusion for frizz-free longevity',
      'Bespoke face-framing silhouette tailored to bone structure',
      'Botanical heat-shield finish lasting up to 5 days',
    ],
    duration: '75 min',
    durationMinutes: 75,
    price: 165,
    image: IMAGES.hairAtelier,
    featured: true,
  },
  {
    id: 'hair-coloring',
    number: '02',
    category: 'Hair',
    name: 'Dimensional Balayage & Gloss',
    tagline: 'Sunlit depth crafted with bond-preserving botanical color.',
    description:
      'Hand-painted French balayage designed for seamless grow-out, paired with an ammonia-free demi-permanent gloss and structural bond reconstruction.',
    benefits: [
      'Custom tonal formulation matched to skin undertone',
      'Integrated amino-bond protector during processing',
      'Multi-dimensional shine glaze and sculpted blow-dry',
    ],
    duration: '150 min',
    durationMinutes: 150,
    price: 290,
    image: IMAGES.hairAtelier,
    featured: true,
  },
  {
    id: 'bridal-makeup',
    number: '03',
    category: 'Makeup',
    name: 'Atelier Bridal Makeup & Chignon',
    tagline: 'Luminous 16-hour editorial complexion for timeless photography.',
    description:
      'Private bridal suite session combining lymphatic skin prep, micro-layered veil foundation, custom individual lash mapping, and an architectural silk updo.',
    benefits: [
      'Flash-tested, crease-resistant couture complexion',
      'Includes bespoke touch-up kit for evening transition',
      'Complimentary veil and headpiece placement',
    ],
    duration: '120 min',
    durationMinutes: 120,
    price: 420,
    image: IMAGES.bridalGlam,
    featured: true,
  },
  {
    id: 'pro-makeup',
    number: '04',
    category: 'Makeup',
    name: 'Evening & Editorial Makeup',
    tagline: 'Soft-focus sculpting with luminous satin skin finish.',
    description:
      'Tailored for galas, black-tie portraits, and red-carpet appearances. Features hydrating cryo-prep, cashmere eyeshadow blending, and balanced lip artistry.',
    benefits: [
      'Cryo-globe depuffing prep prior to complexion work',
      'Custom color harmony matched to wardrobe and lighting',
      'Featherlight individual silk accent lashes included',
    ],
    duration: '60 min',
    durationMinutes: 60,
    price: 185,
    image: IMAGES.bridalGlam,
  },
  {
    id: 'facial-treatments',
    number: '05',
    category: 'Skincare',
    name: 'Sculptural Buccal & Quartz Facial',
    tagline: 'Deep myofascial lifting paired with warm botanical elixirs.',
    description:
      'Our signature non-invasive lift combines intra-oral buccal release, rose quartz lymphatic sculpting, and cold-pressed bakuchiol serum to restore facial contour.',
    benefits: [
      'Releases jaw tension and visibly lifts cheekbones',
      'Boosts micro-circulation for immediate glass-skin glow',
      'Zero downtime with deeply calmed skin barrier',
    ],
    duration: '90 min',
    durationMinutes: 90,
    price: 240,
    image: IMAGES.facialRitual,
    featured: true,
  },
  {
    id: 'skincare',
    number: '06',
    category: 'Skincare',
    name: 'Cellular Renewal & Cryo-Peptide Therapy',
    tagline: 'Clinical peptide infusion meets serene atelier calm.',
    description:
      'Gentle enzymatic resurfacing clears dull surface buildup before ultrasonic microcurrent toning and 633nm red-light therapy energize collagen synthesis.',
    benefits: [
      'Refines pore texture without harsh acid peeling',
      'Targeted peptide ampoule sealed with cryo-wand',
      'Personalized 4-week home ritual prescription',
    ],
    duration: '75 min',
    durationMinutes: 75,
    price: 215,
    image: IMAGES.facialRitual,
  },
  {
    id: 'manicure-pedicure',
    number: '07',
    category: 'Nails & Spa',
    name: 'Velours Botanical Manicure & Pedicure',
    tagline: 'Precision cuticle architecture and sheer mineral glaze.',
    description:
      'Waterless e-file cuticle refinement, warm rosewater exfoliation, heated shea paraffin wrap, and breathable Japanese builder gel in timeless neutrals or deep plum.',
    benefits: [
      'Strengthens natural nail plate with HEMA-free builder',
      'Extended forearm and reflexology foot massage',
      'Chip-resistant mirror finish for up to 3 weeks',
    ],
    duration: '80 min',
    durationMinutes: 80,
    price: 135,
    image: IMAGES.heroInterior,
  },
  {
    id: 'eyelash-extensions',
    number: '08',
    category: 'Lashes & Brows',
    name: 'Cashmere Silk Lash Extensions',
    tagline: 'Weightless, airy lash framing tailored to eye anatomy.',
    description:
      'Micro-mapped lash artistry using ultra-fine Korean PBT silk fibers placed one-by-one for natural curl lift and effortless morning definition.',
    benefits: [
      'Low-fume sensitive adhesive for zero eye irritation',
      'Custom curl blend (J, B, C, or L) for eye lift',
      'Lash cleanser brush and care guide included',
    ],
    duration: '105 min',
    durationMinutes: 105,
    price: 195,
    image: IMAGES.bridalGlam,
  },
  {
    id: 'eyebrow-styling',
    number: '09',
    category: 'Lashes & Brows',
    name: 'Architectural Brow Lamination & Tint',
    tagline: 'Balanced symmetry with soft, feathered fullness.',
    description:
      'Golden-ratio caliper mapping followed by keratin-infused brow lamination, precision tweezing, and custom hybrid stain to frame the upper face.',
    benefits: [
      'Nourishing keratin bond serum prevents dryness',
      'Tailored arch balance without harsh stenciling',
      'Lasts 6 to 8 weeks with effortless daily brushing',
    ],
    duration: '50 min',
    durationMinutes: 50,
    price: 110,
    image: IMAGES.leadDirector,
  },
  {
    id: 'spa-relaxation',
    number: '10',
    category: 'Nails & Spa',
    name: 'Amaranth & Amber Private Spa Sanctuary',
    tagline: 'Two uninterrupted hours of restorative sensory quiet.',
    description:
      'Full-body warm amber oil wrap, rhythmic scalp acupressure, warm stone back release, and private herbal infusion lounge in our sound-insulated suite.',
    benefits: [
      'Private candlelit suite with temperature-controlled linen bed',
      'Custom essential oil blend compounded before session',
      'Includes artisanal floral tisane and quiet recovery hour',
    ],
    duration: '120 min',
    durationMinutes: 120,
    price: 310,
    image: IMAGES.facialRitual,
  },
];

export const SALON_SPECIALISTS: SalonSpecialist[] = [
  {
    id: 'camille-laurent',
    name: 'Camille Laurent',
    role: 'Creative Director & Master Aesthetician',
    specialty: 'Sculptural Buccal Facials & Skin Architecture',
    experience: '14 years · Paris & Geneva',
    bio: 'Trained in Parisian myofascial sculpting and holistic dermatology, Camille founded Maison Amarante to unite clinical precision with unhurried sensory calm.',
    image: IMAGES.leadDirector,
    accentNote: 'Speaks English & French',
  },
  {
    id: 'soraia-vance',
    name: 'Soraia Vance',
    role: 'Lead Colorist & Hair Architect',
    specialty: 'Dimensional Balayage & Couture Cuts',
    experience: '11 years · London & Milan',
    bio: 'Known for seamless, lived-in luminosity and healthy hair integrity, Soraia crafts custom tonal formulas that age gracefully between studio visits.',
    image: IMAGES.hairAtelier,
    accentNote: 'Editorial Color Specialist',
  },
  {
    id: 'elena-marchetti',
    name: 'Elena Marchetti',
    role: 'Bridal & Editorial Makeup Director',
    specialty: 'Bridal Couture & Luminous Complexion',
    experience: '12 years · Milan Fashion Week',
    bio: 'Elena’s signature lies in skin that looks untouched yet camera-ready—balancing sheer radiance with sculptural definition that endures through every toast.',
    image: IMAGES.bridalGlam,
    accentNote: 'Private Bridal Suite Lead',
  },
  {
    id: 'nadia-okafor',
    name: 'Nadia Okafor',
    role: 'Senior Brow, Lash & Spa Specialist',
    specialty: 'Architectural Brows & Restorative Rituals',
    experience: '9 years · New York & Zurich',
    bio: 'Combining anatomical brow mapping with soothing spa therapy, Nadia designs subtle, harmonious enhancements that honor each guest’s natural features.',
    image: IMAGES.facialRitual,
    accentNote: 'Certified Keratin & Lash Artist',
  },
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'offer-lumiere-upgrade',
    code: 'AMARANTE-LED',
    title: 'First-Visit Sanctuary Privilege',
    subtitle: 'Complimentary LED & Scalp Elixir',
    description:
      'Reserve any 90-minute Sculptural Buccal Facial and receive a complimentary 20-minute red-light renewal and warm rosemary scalp ritual.',
    validThrough: 'Seasonal Atelier Invitation',
    serviceId: 'facial-treatments',
    image: IMAGES.facialRitual,
  },
  {
    id: 'offer-bridal-suite',
    code: 'BRIDAL-ATELIER',
    title: 'Private Bridal Suite Touch-Up Kit',
    subtitle: 'Curated Full-Size Lip & Veil Set',
    description:
      'Book your Atelier Bridal Makeup & Chignon session and enjoy private suite exclusivity along with a bespoke touch-up pouch prepared by Elena.',
    validThrough: '2026–2027 Bridal Calendar',
    serviceId: 'bridal-makeup',
    image: IMAGES.bridalGlam,
  },
  {
    id: 'offer-midweek-serenity',
    code: 'MIDWEEK-45',
    title: 'Midweek Color & Silk Credit',
    subtitle: '$45 Atelier Credit · Tue–Thu Mornings',
    description:
      'Guests booking Dimensional Balayage & Gloss between 09:30 and 12:30 Tuesday through Thursday receive $45 toward home silk care.',
    validThrough: 'Tuesday – Thursday Mornings',
    serviceId: 'hair-coloring',
    image: IMAGES.hairAtelier,
  },
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'pkg-lumiere',
    name: 'The Lumière Half-Day Ritual',
    subtitle: 'Skin radiance, silk blowout, and botanical nail care',
    duration: '3 hours 15 min',
    price: 465,
    savingsNote: 'Save $75 vs. individual rituals',
    includes: [
      'Sculptural Buccal & Rose Quartz Facial (90 min)',
      'Couture Hair Styling & Silk Ritual (75 min)',
      'Velours Botanical Manicure finish',
      'Private herbal tea & mineral refreshment service',
    ],
    primaryServiceId: 'facial-treatments',
  },
  {
    id: 'pkg-sovereign-bridal',
    name: 'The Sovereign Bridal Suite',
    subtitle: 'Complete pre-event skin preparation & wedding day artistry',
    duration: '5 hours across two visits',
    price: 780,
    savingsNote: 'Includes private suite buyout',
    includes: [
      'Full Bridal Makeup & Chignon Trial + Wedding Day Session',
      'Cellular Renewal & Cryo-Peptide Glow Facial (3 days prior)',
      'Cashmere Silk Lash Mapping & Brow Architecture',
      'Chilled botanical sparkling toast & full touch-up kit',
    ],
    primaryServiceId: 'bridal-makeup',
    featured: true,
  },
  {
    id: 'pkg-seasonal-renewal',
    name: 'The Seasonal Hair & Brow Atelier',
    subtitle: 'Dimensional color transformation and upper-face framing',
    duration: '3 hours 30 min',
    price: 410,
    savingsNote: 'Save $55 · Includes bond elixir',
    includes: [
      'Dimensional Balayage & Gloss Ritual (150 min)',
      'Architectural Brow Lamination & Botanical Tint (50 min)',
      'Amino-acid bond reconstruction mask',
      'Signature soft-wave styling finish',
    ],
    primaryServiceId: 'hair-coloring',
  },
];

export const TRANSFORMATION_CASES: TransformationCase[] = [
  {
    id: 'trans-bridal',
    title: 'Luminous Bridal Complexion & Chignon',
    category: 'Bridal Couture',
    specialist: 'Elena Marchetti',
    duration: '120 min',
    beforeNote: 'Dehydrated winter skin tone, uneven redness around cheeks, and fine hair lacking crown hold.',
    afterNote: 'Cryo-hydrated glass complexion, soft champagne lid light, and architectural silk chignon built for 16-hour wear.',
    image: IMAGES.bridalGlam,
  },
  {
    id: 'trans-balayage',
    title: 'Multi-Tonal Chestnut & Honey Balayage',
    category: 'Hair Architecture',
    specialist: 'Soraia Vance',
    duration: '150 min',
    beforeNote: 'Brassy faded highlights with dry mid-lengths and flat, single-tone crown shadow.',
    afterNote: 'Seamless root smudge into warm honey ribbons, restored lipid cuticle shine, and weightless cascading waves.',
    image: IMAGES.hairAtelier,
  },
  {
    id: 'trans-facial',
    title: 'Buccal Contour & Barrier Restoration',
    category: 'Sculptural Skincare',
    specialist: 'Camille Laurent',
    duration: '90 min',
    beforeNote: 'Lower-jaw tension, morning puffiness, and compromised barrier sensitivity.',
    afterNote: 'Visible cheekbone elevation, decongested jawline contour, and calm, luminous hydration without redness.',
    image: IMAGES.facialRitual,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    clientName: 'Margaux Delacroix',
    occasion: 'Autumn Wedding Bride',
    serviceName: 'The Sovereign Bridal Suite',
    quote:
      'Before my trial, I worried heavy bridal makeup would mask my freckles. Elena prepped my skin with cryo-serums and layered veil-thin radiance—at midnight, after hours of dancing, my complexion still looked freshly lit.',
    outcome: '16-hour weightless bridal finish',
  },
  {
    id: 'test-2',
    clientName: 'Claire Thornton',
    occasion: 'Architectural Partner',
    serviceName: 'Dimensional Balayage & Gloss',
    quote:
      'My hair was brittle from years of harsh salon lightening. Soraia rebuilt the bond structure first and painted warm honey ribbons that still looked intentional four months later without a harsh root line.',
    outcome: 'Seamless 16-week color grow-out',
  },
  {
    id: 'test-3',
    clientName: 'Dr. Hannah Al-Mansoor',
    occasion: 'Medical Aesthetics Fellow',
    serviceName: 'Sculptural Buccal & Quartz Facial',
    quote:
      'Working long clinical shifts left constant tension in my jaw and dull skin. Ninety minutes with Camille completely released the tightness and restored genuine skin clarity without aggressive peels.',
    outcome: 'Immediate contour lift, zero downtime',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How far in advance should I reserve my appointment or bridal suite?',
    answer:
      'For weekday facials, styling, or nail rituals, we recommend booking 5 to 10 days ahead. Weekend dimensional color appointments fill 3 to 4 weeks out, and private bridal suite reservations are best secured 3 to 6 months prior to your wedding date.',
  },
  {
    id: 'faq-2',
    question: 'What is included when I submit an appointment request online?',
    answer:
      'Every online booking checks live specialist availability on our studio calendar and secures your exact time slot immediately with a confirmation reference code and downloadable calendar invite. No prepayment is charged online; settling occurs at the atelier after your service.',
  },
  {
    id: 'faq-3',
    question: 'Are your skincare, lash, and hair color formulations cruelty-free and gentle?',
    answer:
      'Yes. Every botanical elixir, ammonia-free hair gloss, and HEMA-free Japanese nail builder at Maison Amarante is cruelty-free, paraben-free, and selected for barrier safety. Please note any sensitivities in the special requests field so your specialist can prepare custom blends.',
  },
  {
    id: 'faq-4',
    question: 'What is your rescheduling or cancellation etiquette?',
    answer:
      'We kindly request at least 24 hours notice for individual rituals and 72 hours for half-day packages or color sessions. Because our suites are reserved exclusively for one guest at a time, late changes allow us to offer the calm hour to our waitlist.',
  },
  {
    id: 'faq-5',
    question: 'Can I book multiple services back-to-back in one visit?',
    answer:
      'Certainly. You can select one of our curated packages or note additional treatments in your booking request so our concierge coordinates seamless timing between your hair, skin, and nail specialists.',
  },
  {
    id: 'faq-6',
    question: 'Do you offer private consultations before major color or bridal commitments?',
    answer:
      'Yes. Complimentary 15-minute tone and skin consultations can be arranged ahead of dimensional balayage or bridal packages—simply mention it in your booking request or message our concierge via WhatsApp.',
  },
];

export const EDITORIAL_VIDEOS: EditorialVideo[] = [
  {
    id: 'vid-1',
    title: 'Five-Minute Morning Lymphatic Gua Sha Ritual',
    duration: '06:18',
    topic: 'Skincare Rituals',
    summary:
      'Camille Laurent demonstrates the exact upward feathering pressure and botanical oil slip used in our studio to depuff cheekbones before makeup.',
    steps: [
      'Warm 4 drops of camellia-rosehip elixir between palms',
      'Open cervical drainage channels gently along the collarbone',
      'Sweep rose quartz flat-edge along the jawline at a 15-degree angle',
    ],
    thumbnail: IMAGES.facialRitual,
  },
  {
    id: 'vid-2',
    title: 'How to Preserve Mirror-Gloss Balayage at Home',
    duration: '08:42',
    topic: 'Hair Care Atelier',
    summary:
      'Soraia Vance shares thermal protection layering, cool-water rinse habits, and silk pillowcase care that extend tonal richness past week twelve.',
    steps: [
      'Apply amino-acid leave-in mist on damp mid-lengths only',
      'Direct nozzle downward along the cuticle at medium heat',
      'Seal ends with two drops of cold-pressed abyssinian oil',
    ],
    thumbnail: IMAGES.hairAtelier,
  },
  {
    id: 'vid-3',
    title: 'Inside the Bridal Suite: Luminous Veil Skin Prep',
    duration: '07:15',
    topic: 'Bridal Artistry',
    summary:
      'Elena Marchetti walks through flash-proof hydration layering and subtle champagne lid sculpting for all-day bridal photography.',
    steps: [
      'Layer hyaluronic mist under barrier cream 15 minutes before foundation',
      'Buff cream illuminator solely onto high-plane cheekbones',
      'Set T-zone delicately with micro-milled translucent silk powder',
    ],
    thumbnail: IMAGES.bridalGlam,
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Travertine & Brass Styling Gallery',
    category: 'Salon Interior',
    aspect: 'landscape' as const,
    image: IMAGES.heroInterior,
    caption: 'Sunlit limestone arches and deep plum velvet styling chairs inside the main salon.',
  },
  {
    id: 'gal-2',
    title: 'Candlelit Evening Atelier Look',
    category: 'Couture Styling',
    aspect: 'portrait' as const,
    image: IMAGES.introPortrait,
    caption: 'Champagne silk silhouette and softly sculpted updo prepared for gala evening.',
  },
  {
    id: 'gal-3',
    title: 'Luminous Bridal Chignon & Glow',
    category: 'Bridal Makeup',
    aspect: 'landscape' as const,
    image: IMAGES.bridalGlam,
    caption: 'Natural skin luminosity paired with champagne lid shimmer and pinned low bun.',
  },
  {
    id: 'gal-4',
    title: 'Rose Quartz Buccal Sculpting',
    category: 'Facial Suite',
    aspect: 'landscape' as const,
    image: IMAGES.facialRitual,
    caption: 'Warm botanical oils and myofascial release in our quiet stone treatment room.',
  },
  {
    id: 'gal-5',
    title: 'Honey-Chestnut Dimensional Waves',
    category: 'Hair Coloring',
    aspect: 'landscape' as const,
    image: IMAGES.hairAtelier,
    caption: 'Hand-painted balayage ribbons with silk protein gloss finish.',
  },
  {
    id: 'gal-6',
    title: 'Camille Laurent in Studio',
    category: 'Our Specialists',
    aspect: 'portrait' as const,
    image: IMAGES.leadDirector,
    caption: 'Creative Director Camille Laurent reviewing morning client formulations.',
  },
];
