import type { WhatsAppEntryKey } from '../config/whatsapp';
import sourceStockLogo from '../assets/images/source-and-stock-logo.png';
import heroEditorialKitchen from '../assets/images/hero_editorial_kitchen_1796378479489.jpg';
import serviceGroceriesProduce from '../assets/images/service_groceries_produce_1796378480771.jpg';
import serviceHouseholdEssentials from '../assets/images/service_household_essentials_1796378481728.jpg';
import serviceAirbnbHospitality from '../assets/images/service_airbnb_hospitality_1796378481624.jpg';
import serviceCorporatePantry from '../assets/images/service_corporate_pantry_1796378481386.jpg';
import serviceEventsGathering from '../assets/images/service_events_gathering_1796378482038.jpg';

export const BRAND_ASSETS = {
  logoUrl: sourceStockLogo,
  brandName: 'Source&Stock',
  tagline: 'Source. Stock. Sorted.',
  promise: 'Your needs. Our sourcing. Sorted.',
  principle: 'Make shopping feel taken care of.',
  heroImage: heroEditorialKitchen,
};

export interface FounderVideoConfig {
  eyebrow: string;
  heading: string;
  supportingCopy: string;
  caption: string;
  founderNote: string;
  founderAttribution: string;
  /**
   * Supply a direct video file path/URL (MP4/WebM) or YouTube/Vimeo embed URL
   * and an optional poster image URL when the founder film is ready.
   */
  videoUrl: string | null;
  posterUrl: string | null;
}

export const FOUNDER_VIDEO: FounderVideoConfig = {
  eyebrow: 'The Story Behind Source&Stock',
  heading: "There's a better way to get things done.",
  supportingCopy:
    "Source&Stock was built around a simple idea: getting the things you need shouldn't have to take so much of your time. Whether it's for everyday life, your home, your business or a special occasion, we're here to make sourcing easier.",
  caption: 'A little introduction from the person behind Source&Stock.',
  founderNote:
    '“Every request begins with a real day, a busy household, or a moment you want to get right. We built Source&Stock so you can hand over the legwork with confidence—and focus on everything else.”',
  founderAttribution: 'Founder, Source&Stock',
  videoUrl: null,
  posterUrl: null,
};

export interface NavItem {
  label: string;
  href: string;
}

export const NAVIGATION_ITEMS: NavItem[] = [
  { label: 'Our Story', href: '#story' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Standards', href: '#trust' },
  { label: 'Service Levels', href: '#service-levels' },
];

export interface StoryHighlight {
  number: string;
  title: string;
  detail: string;
}

export const BRAND_STORY = {
  eyebrow: 'The Everyday Friction',
  headline: "Life is busy enough. Shopping shouldn't make it busier.",
  paragraphs: [
    'Between work commitments, running a household, hosting guests, or organizing a gathering, sourcing the right items across multiple stores quietly consumes hours of your week.',
    'Lists grow longer, availability shifts from shelf to shelf, and coordinating pickups or deliveries turns straightforward errands into a second job.',
    'Source&Stock steps in as a calm, dependable partner—taking the legwork, verification, and coordination off your hands so what you need arrives without the friction.',
  ],
  highlights: [
    {
      number: '01',
      title: 'Time reclaimed',
      detail: 'Hand over the multi-stop errands and spend your hours where they actually matter.',
    },
    {
      number: '02',
      title: 'One clear conversation',
      detail:
        'No complicated forms or fragmented apps—just direct human conversation on WhatsApp or social media.',
    },
    {
      number: '03',
      title: 'Thoughtful sourcing',
      detail: 'Items selected with care for your preferences, quality expectations, and occasion.',
    },
  ] as StoryHighlight[],
};

export interface ServiceCategory {
  id: string;
  index: string;
  name: string;
  shortTag: string;
  description: string;
  scopeNote: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  whatsappKey: WhatsAppEntryKey;
}

/**
 * Service descriptions are structured here for straightforward editing
 * as Source&Stock refines operational details.
 */
export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'groceries',
    index: '01',
    name: 'Groceries',
    shortTag: 'Everyday Food & Market Sourcing',
    description:
      'Everyday food shopping and thoughtful grocery sourcing—from fresh produce and pantry staples to preferred household brands, selected to match how you actually cook and eat.',
    scopeNote: 'Fresh produce · Pantry staples · Specialty food runs',
    image: serviceGroceriesProduce,
    imageAlt: 'Fresh organic produce, herbs, figs, lemons, and crusty sourdough arranged on warm limestone',
    ctaLabel: 'Discuss Groceries',
    whatsappKey: 'groceries',
  },
  {
    id: 'household',
    index: '02',
    name: 'Household',
    shortTag: 'Home Care & Daily Essentials',
    description:
      'Essential items and domestic restocking handled cleanly—cleaning supplies, toiletries, paper goods, and everyday home necessities coordinated before shelves run empty.',
    scopeNote: 'Home care · Personal essentials · Routine restocks',
    image: serviceHouseholdEssentials,
    imageAlt: 'Amber apothecary bottles, waffle cotton towels, ceramic jars, and beeswax candles on a timber shelf',
    ctaLabel: 'Discuss Household',
    whatsappKey: 'household',
  },
  {
    id: 'airbnb',
    index: '03',
    name: 'Airbnb',
    shortTag: 'Short-Let & Guest Readiness',
    description:
      'Practical shopping and sourcing support for Airbnb hosts and short-let operators—guest welcome provisions, bathroom amenities, linens, and property restocking between stays.',
    scopeNote: 'Welcome provisions · Guest amenities · Turnover supplies',
    image: serviceAirbnbHospitality,
    imageAlt: 'Sunlit boutique apartment dining table with fresh eucalyptus, coffee provisions, and folded linens',
    ctaLabel: 'Discuss Airbnb Support',
    whatsappKey: 'airbnb',
  },
  {
    id: 'corporate',
    index: '04',
    name: 'Corporate',
    shortTag: 'Office & Workspace Procurement',
    description:
      'Reliable business and corporate sourcing requirements—executive pantry restocks, meeting refreshments, office consumables, and coordinated workplace supply runs.',
    scopeNote: 'Pantry hospitality · Office consumables · Team supplies',
    image: serviceCorporatePantry,
    imageAlt: 'Executive office pantry counter with walnut cabinetry, espresso service, and fresh refreshments',
    ctaLabel: 'Discuss Corporate',
    whatsappKey: 'corporate',
  },
  {
    id: 'events',
    index: '05',
    name: 'Events',
    shortTag: 'Gatherings & Occasion Prep',
    description:
      'Dedicated shopping and sourcing for event preparation—private dinners, celebrations, and hosted gatherings where beverages, dry goods, tableware, and provisions need to come together smoothly.',
    scopeNote: 'Host provisions · Beverages & dry goods · Occasion prep',
    image: serviceEventsGathering,
    imageAlt: 'Warm late-afternoon dining table prepared with ceramic dinnerware, botanicals, and grazing platters',
    ctaLabel: 'Discuss Events',
    whatsappKey: 'events',
  },
];

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
  detail: string;
}

export const HOW_IT_WORKS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Get in Touch',
    description:
      "Reach out through WhatsApp or any of our social media channels. Tell us what you need, and we'll take it from there.",
    detail:
      'Connect via WhatsApp, Instagram, Facebook, or your preferred channel and share your list, preferences, or context.',
  },
  {
    step: '02',
    title: 'We Source',
    description: 'The team reviews your requirements and handles the sourcing process.',
    detail: 'We check trusted suppliers and stores to locate every item on your list.',
  },
  {
    step: '03',
    title: 'We Confirm',
    description: 'The team communicates product availability, applicable shopping costs and delivery charges.',
    detail: 'Nothing proceeds without clear upfront agreement on availability and total cost.',
  },
  {
    step: '04',
    title: 'We Get It To You',
    description: 'Once the details are agreed upon, delivery is coordinated.',
    detail: 'Your order is packed thoughtfully and scheduled for coordinated handoff.',
  },
];

export interface TrustPrinciple {
  index: string;
  title: string;
  description: string;
}

export const TRUST_PRINCIPLES: TrustPrinciple[] = [
  {
    index: '01',
    title: 'Clear Communication',
    description:
      'Direct updates from the moment you send your list through final delivery coordination, without ambiguity.',
  },
  {
    index: '02',
    title: 'Understanding Your Preferences',
    description:
      'Whether it is a specific cut, brand, ripeness, or dietary preference, we take time to note how you like things chosen.',
  },
  {
    index: '03',
    title: 'Transparent Cost Confirmation',
    description:
      'Product availability, shopping costs, and applicable delivery charges are communicated and confirmed clearly before fulfillment.',
  },
  {
    index: '04',
    title: 'Organized Sourcing',
    description:
      'Lists are checked systematically across categories so multi-item requests arrive complete and well-packed.',
  },
  {
    index: '05',
    title: 'Delivery Coordination',
    description:
      'Once details are agreed upon, drop-off timing and handoff logistics are arranged around your schedule.',
  },
  {
    index: '06',
    title: 'Attentive Customer Support',
    description:
      'A responsive human team stays reachable across WhatsApp, Instagram, Facebook, and our other available channels whenever you have questions, adjustments, or follow-up requests.',
  },
];

export interface ClientTestimonial {
  id: string;
  customerName: string;
  serviceCategory: string;
  location: string;
  quote: string;
}

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 'testimonial-1',
    customerName: 'Amara Okafor',
    serviceCategory: 'Groceries & Household',
    location: 'Ikoyi',
    quote:
      '"Sending my weekly list and having everything confirmed clearly beforehand changed how our week runs. Fresh produce, pantry staples, and household restocks arrive sorted without a single wasted Saturday morning."',
  },
  {
    id: 'testimonial-2',
    customerName: 'Tunde & Kemi Adeyemi',
    serviceCategory: 'Airbnb',
    location: 'Victoria Island',
    quote:
      '"Managing guest turnovers across two apartments used to mean constant last-minute store runs. Source&Stock handles our welcome provisions and bathroom amenities reliably between stays."',
  },
  {
    id: 'testimonial-3',
    customerName: 'Chidi Nwosu',
    serviceCategory: 'Corporate & Events',
    location: 'Lekki Phase 1',
    quote:
      '"From keeping our studio pantry stocked to pulling together supplies for client hosting, their communication is direct, costs are agreed upfront, and delivery always fits our schedule."',
  },
];

export interface ServiceLevel {
  id: string;
  index: string;
  name: string;
  orderThreshold: string;
  lead: string;
  description: string;
  ctaLabel: string;
  whatsappKey: WhatsAppEntryKey;
}

export const SERVICE_LEVELS_INTRO = {
  eyebrow: 'Service Levels',
  heading: 'Get us at the level that works for you.',
  supportingCopy:
    "Whether you're placing a smaller order or sourcing for something bigger, there's a Source&Stock experience to match. Choose the level that fits your order and let us handle the sourcing.",
  thresholdNote:
    'These ranges reflect your order value—no memberships, registrations, or recurring fees.',
};

export const SERVICE_LEVELS: ServiceLevel[] = [
  {
    id: 'easy',
    index: '01',
    name: 'Easy',
    orderThreshold: '₦30,000 – ₦49,000',
    lead: 'For when you know what you need and just want help getting it.',
    description:
      'Share the list you already have in mind and let our team take care of the run. Straightforward, friendly sourcing so your items get picked up and sorted without disrupting your day.',
    ctaLabel: 'Explore Easy',
    whatsappKey: 'easy',
  },
  {
    id: 'extra',
    index: '02',
    name: 'Extra',
    orderThreshold: '₦50,000 – ₦99,000',
    lead: 'For when you need a little more help bringing everything together.',
    description:
      'Designed for more involved requests across multiple items, preferred choices, or different stops—giving you attentive support to pull the whole order into place cleanly.',
    ctaLabel: 'Explore Extra',
    whatsappKey: 'extra',
  },
  {
    id: 'everything',
    index: '03',
    name: 'Everything',
    orderThreshold: '₦100,000 and above',
    lead: "For when you'd rather hand over the list and let us handle the sourcing.",
    description:
      'Our most hands-off sourcing experience. Pass your requirements across and step back while we work through the sourcing, confirm the details with you, and coordinate getting it to you.',
    ctaLabel: 'Explore Everything',
    whatsappKey: 'everything',
  },
];

export interface SourceCoreValue {
  index: string;
  letter: 'S' | 'O' | 'U' | 'R' | 'C' | 'E';
  title: string;
  description: string;
}

export const BRAND_IDENTITY_CONTENT = {
  brandTitle: 'SOURCE & STOCK',
  brandTagline: 'Source. Stock. Sorted.',
  mission: {
    heading: 'Our Mission',
    body: 'To simplify everyday living and business operations by providing reliable, convenient and efficient sourcing, shopping and procurement services. We are committed to helping individuals, families and businesses access quality products and essential supplies through thoughtful sourcing, dependable service and seamless delivery.',
  },
  vision: {
    heading: 'Our Vision',
    body: 'To become a leading and trusted procurement and provisioning company, transforming how individuals, families and businesses source and manage their everyday needs across homes, hospitality, corporate spaces and beyond.',
  },
  valuesHeading: 'Our Core Values — SOURCE',
  values: [
    {
      index: '01',
      letter: 'S',
      title: 'Service Excellence',
      description:
        "We are committed to providing exceptional, personalised service that consistently meets and exceeds our clients' expectations.",
    },
    {
      index: '02',
      letter: 'O',
      title: 'Ownership',
      description:
        "We take responsibility for every assignment, treating our clients' needs, resources and expectations with care and commitment.",
    },
    {
      index: '03',
      letter: 'U',
      title: 'Uncompromising Quality',
      description:
        'We maintain high standards in the products we source, the suppliers we engage and the services we deliver.',
    },
    {
      index: '04',
      letter: 'R',
      title: 'Reliability',
      description:
        'We honour our commitments and strive to be a dependable partner our clients can confidently trust.',
    },
    {
      index: '05',
      letter: 'C',
      title: 'Convenience',
      description:
        'We simplify shopping and procurement by saving our clients time, reducing stress and making essential supplies easier to access.',
    },
    {
      index: '06',
      letter: 'E',
      title: 'Efficiency',
      description:
        'We value organisation, prompt execution, smart sourcing and seamless delivery in everything we do.',
    },
  ] as SourceCoreValue[],
};

export const INTRO_FLYER = {
  imageUrl: 'https://media.broadbrand.com.ng/image/IMG_8960.JPG.jpeg',
  alt: 'Source&Stock — Your Market Errands, Our Service!',
};
