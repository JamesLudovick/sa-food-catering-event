import {
  BookingRequest,
  EquipmentAddon,
  FaqItem,
  ServiceItem,
  SignatureMenu,
  TestimonialItem,
} from '../types';

export const BRAND = {
  name: 'SA FOOD CATERING & EVENT',
  shortName: 'SA Food Catering & Event',
  tagline: 'Concept to Execution – Event Management',
  heroLead:
    'Creating memorable experiences through exceptional catering and professional event management.',
  welcome:
    'Welcome to SA Food Catering & Event, your trusted event and catering partner in Moshi, Kilimanjaro, Tanzania.',
  overview:
    'We provide catering, event planning, venue decoration, equipment rentals and event setup services. From intimate private celebrations to large corporate functions and outdoor gatherings across Kilimanjaro, we work to bring every event vision to life.',
  promise: 'Quality service, professional coordination and memorable experiences.',
  ctaLine: 'Contact us today for your event quotation.',
  location: 'Moshi, Kilimanjaro, Tanzania',
  shortLocation: 'Moshi, Kilimanjaro',
  address: 'Moshi Town & Shanty Town Area, Kilimanjaro, Tanzania',
  phone: '+255 754 000 418',
  whatsappRaw: '255754000418',
  email: 'bookings@safoodcatering.co.tz',
  hours: 'Mon – Sun: 7:00 AM – 8:00 PM EAT',
  serviceAreas: 'Moshi · Shanty Town · Soweto · Rau · Marangu · Hai · Himo · Kilimanjaro Region',
};

export const ABOUT_CONTENT = {
  heading: 'About SA Food Catering & Event',
  paragraphs: [
    'SA Food Catering & Event is a premier catering and event management business based in Moshi, Kilimanjaro, Tanzania.',
    'We specialize in delivering catering services, event coordination, venue decoration, equipment rentals and complete event setup solutions across the Kilimanjaro region.',
    'Our approach combines creativity, warm Tanzanian hospitality, attention to detail and professional service delivery to ensure that every event is organized with care.',
  ],
  vision:
    'To become a trusted and recognized catering and event management company in Tanzania.',
  mission:
    'To deliver quality catering and event solutions through creativity, professionalism, reliability and customer satisfaction.',
  coreValues: [
    {
      title: 'Professionalism',
      detail:
        'Disciplined hospitality staff, clear timelines, and courteous execution from initial enquiry to final breakdown.',
    },
    {
      title: 'Quality and excellence',
      detail:
        'Fresh highland Kilimanjaro ingredients, pristine equipment, and refined presentation at every table.',
    },
    {
      title: 'Creativity and innovation',
      detail:
        'Bespoke venue styling, thoughtfully curated menus, and modern event concepts tailored to each client vision.',
    },
    {
      title: 'Reliability',
      detail:
        'On-time setup, dependable logistics, and proactive contingency planning across Moshi and Kilimanjaro.',
    },
    {
      title: 'Customer satisfaction',
      detail:
        'Responsive communication, transparent quotations, and warm personalized care for every host and guest.',
    },
    {
      title: 'Teamwork',
      detail:
        'Seamless coordination between our chefs, decorators, logistics crew, and dedicated on-site event coordinators.',
    },
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'catering-buffet',
    number: 1,
    title: 'Catering and Buffet',
    shortDescription:
      'Food preparation, buffet arrangements, menu planning and catering for private and corporate functions.',
    detailedDescription:
      'From beloved Kilimanjaro and Swahili hospitality classics to curated international banquet menus, our culinary team handles fresh ingredient sourcing, gleaming buffet lines, chafing setups, and uniformed servers for gatherings of every scale.',
    category: 'Catering',
    image: 'images/service-catering.jpg',
    inclusions: [
      'Custom menu planning (Kilimanjaro specialties, Swahili & international cuisine)',
      'Full buffet line styling with polished chafing dishes and crisp linens',
      'Uniformed catering servers and attentive buffet hosts',
      'Dietary accommodations (halal, vegetarian, plant-based & allergy-aware)',
    ],
    baseRateTzs: 450000,
    perGuestRateTzs: 28000,
    typicalGuests: '30 – 1,500+ guests',
  },
  {
    id: 'weddings-private',
    number: 2,
    title: 'Weddings and Private Events',
    shortDescription:
      'Wedding coordination, birthday celebrations, anniversaries and special occasions.',
    detailedDescription:
      'We bring grace and calm coordination to life’s most cherished celebrations in Moshi—kitchen parties, traditional send-offs, wedding receptions, anniversaries, and milestone birthdays—managing both gourmet dining and venue flow.',
    category: 'Celebrations',
    image: 'images/service-wedding.jpg',
    inclusions: [
      'End-to-end event timeline and vendor coordination',
      'VIP bridal & high-table white-glove dining service',
      'Reception catering, welcome mocktails, and dessert displays',
      'Dedicated on-site lead event coordinator',
    ],
    baseRateTzs: 950000,
    perGuestRateTzs: 35000,
    typicalGuests: '50 – 800 guests',
  },
  {
    id: 'corporate-conferences',
    number: 3,
    title: 'Corporate Events and Conferences',
    shortDescription:
      'Corporate functions, conferences, meetings, launches and organizational events.',
    detailedDescription:
      'Tailored for NGOs, universities, medical symposia, tourism operators, and institutions across Moshi and Kilimanjaro. We deliver punctual tea breaks, executive luncheons, product launches, and polished conference setups.',
    category: 'Corporate & Outdoor',
    image: 'images/service-corporate.jpg',
    inclusions: [
      'Morning & afternoon tea breaks, working lunches, and gala dinners',
      'Conference seating, registration desks, and executive table setup',
      'VIP hospitality and punctual break turnaround',
      'Formal organizational quotations and transparent invoicing',
    ],
    baseRateTzs: 750000,
    perGuestRateTzs: 32000,
    typicalGuests: '20 – 600 delegates',
  },
  {
    id: 'equipment-rentals',
    number: 4,
    title: 'Equipment Rentals',
    shortDescription: 'Chairs, tables, tents and event equipment rental.',
    detailedDescription:
      'Spotless, event-ready marquee tents, banquet and cocktail tables, dressed chairs, crisp linens, and catering equipment—delivered, pitched, and collected on time anywhere in Moshi and Kilimanjaro.',
    category: 'Rentals & Styling',
    image: 'images/service-rentals.jpg',
    inclusions: [
      'High-peak and marquee tents in multiple guest capacities',
      'Banquet chairs, VIP seating, round & rectangular tables',
      'Tablecloths, chair covers, sashes, crockery, and glassware',
      'Timely delivery, complete installation, and post-event takedown',
    ],
    baseRateTzs: 350000,
    perGuestRateTzs: 8500,
    typicalGuests: '25 – 2,000+ seats',
  },
  {
    id: 'decoration-stage',
    number: 5,
    title: 'Decoration and Stage Setup',
    shortDescription:
      'Venue styling, event backdrops, stage design and decorative arrangements.',
    detailedDescription:
      'Transform indoor halls or scenic Mount Kilimanjaro garden venues into showstopping spaces with bespoke stage architecture, lush floral centerpieces, warm ambient lighting, ceiling drapery, and photo-ready backdrops.',
    category: 'Rentals & Styling',
    image: 'images/service-decoration.jpg',
    inclusions: [
      'Custom event backdrops, floral arches, and elevated stage risers',
      'Fresh & silk floral arrangements and luxury table centerpieces',
      'Ambient uplighting, warm fairy lights, and elegant ceiling drapery',
      'Color-theme consultation and full venue floorplan styling',
    ],
    baseRateTzs: 800000,
    perGuestRateTzs: 10000,
    typicalGuests: 'Custom per venue',
  },
  {
    id: 'marathon-outdoor',
    number: 6,
    title: 'Marathon and Outdoor Events',
    shortDescription:
      'Outdoor event planning, participant facilities, catering and event logistics.',
    detailedDescription:
      'Built for the energy of Kilimanjaro—ideal for Kilimanjaro Marathon hospitality tents, community fun runs, charity treks, and outdoor festivals—covering hydration stations, athlete catering, VIP pavilions, and ground logistics.',
    category: 'Corporate & Outdoor',
    image: 'images/service-marathon.jpg',
    inclusions: [
      'Start/finish zone tenting, sponsor booths, and spectator seating',
      'Hydration checkpoints and high-volume participant catering',
      'VIP hospitality lounges and recovery refreshment zones',
      'Experienced field logistics crew and rapid outdoor setup',
    ],
    baseRateTzs: 1200000,
    perGuestRateTzs: 14000,
    typicalGuests: '100 – 3,000+ participants',
  },
  {
    id: 'funeral-services',
    number: 7,
    title: 'Funeral Services',
    shortDescription:
      'Catering, tents, chairs, tables and respectful event arrangements.',
    detailedDescription:
      'Compassionate, prompt, and discreet support when families in Kilimanjaro need it most. We manage rapid tenting, orderly white-draped seating, and warm meal catering with quiet dignity and care.',
    category: 'Celebrations',
    image: 'images/service-funeral.jpg',
    inclusions: [
      'Rapid-response tent, chair, and table setup across Moshi & surrounding villages',
      'Dignified white drapery and respectful floral accents',
      'Warm meal preparation and orderly buffet service for family & guests',
      'Discreet, compassionate on-site coordination team',
    ],
    baseRateTzs: 400000,
    perGuestRateTzs: 16000,
    typicalGuests: '50 – 1,000+ guests',
  },
];

export const SIGNATURE_MENUS: SignatureMenu[] = [
  {
    id: 'kilimanjaro-heritage',
    name: 'Kilimanjaro & Swahili Heritage',
    subtitle: 'Most loved for weddings, send-offs & family celebrations in Moshi',
    badge: 'Client Favorite',
    dishes: [
      'Spiced Beef Pilau & Coconut Biryani Rice',
      'Slow-Braised Mtori & Herb-Roasted Mbuzi Choma',
      'Grilled Tilapia Fillet with Swahili Tamarind Glaze',
      'Kachumbari, Avocado Garden Salad & Fresh Tropical Fruit Platter',
    ],
  },
  {
    id: 'royal-banquet',
    name: 'Royal Celebration Banquet',
    subtitle: 'Elevated multi-course buffet for grand receptions & gala dinners',
    badge: 'Luxury Buffet',
    dishes: [
      'Welcome Passion-Mint & Hibiscus Mocktail Bar',
      'Rosemary Roast Beef, Honey-Glazed Chicken & Butter Naan',
      'Saffron Basmati Rice, Garlic Baby Potatoes & Creamy Vegetable Gratin',
      'Artisan Dessert Table with Mini Pastries & Kilimanjaro Coffee Station',
    ],
  },
  {
    id: 'executive-summit',
    name: 'Executive Corporate & Conference',
    subtitle: 'Punctual full-day hospitality for conferences, NGOs & workshops',
    badge: 'Corporate Ready',
    dishes: [
      'Morning Kilimanjaro Arabica Coffee, Spiced Chai & Fresh Pastries',
      'Balanced Working Buffet Lunch with Protein & Vegetarian Mains',
      'Chilled Fresh Juices, Infused Water & Afternoon Samosa/Vitumbua Break',
      'Dedicated Executive Service Crew with Fast Turnaround',
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Every single detail of our wedding reception in Shanty Town was breathtaking. The food stayed hot and abundant for 300 guests, and the gold floral stage looked straight out of a magazine.',
    author: 'Neema & Baraka M.',
    eventType: 'Wedding Reception & Decoration',
    location: 'Shanty Town, Moshi',
  },
  {
    id: 't2',
    quote:
      'We hired SA Food Catering & Event for our 3-day regional health conference near KCMC. Tea breaks were always 10 minutes early and delegates kept praising the lunch buffet.',
    author: 'Dr. Emmanuel Lyimo',
    eventType: 'Corporate Conference Catering',
    location: 'Moshi, Kilimanjaro',
  },
  {
    id: 't3',
    quote:
      'During our family memorial in Marangu, their team arrived before dawn with spotless tents, chairs, and warm meals for over 400 relatives. Calm, respectful, and deeply reliable.',
    author: 'Mama Joyce Shirima',
    eventType: 'Funeral & Memorial Arrangements',
    location: 'Marangu, Kilimanjaro',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Which areas in Kilimanjaro do you serve?',
    answer:
      'We are based in Moshi and serve the entire Kilimanjaro region—including Shanty Town, Soweto, Rau, Majengo, KCMC, Marangu, Himo, Machame, Hai, Boma Ng’ombe, and surrounding northern Tanzania destinations.',
  },
  {
    question: 'How does the two-route online booking system work?',
    answer:
      'With Option A (Request a quotation), you submit your event details and receive a customized quotation from our team with zero obligation. With Option B (Book and pay a deposit), once you receive and approve our quotation, you pay the agreed deposit via M-Pesa, Tigo Pesa, Airtel Money, or Bank Transfer—and your booking is officially confirmed after payment verification and our acceptance.',
  },
  {
    question: 'How far in advance should we book our wedding or corporate event?',
    answer:
      'For weddings and large corporate conferences, we recommend booking 4–12 weeks ahead to lock in your date and tents. For urgent events such as funeral services, we offer rapid-response setup across Moshi and nearby Kilimanjaro districts.',
  },
  {
    question: 'Can we book equipment rentals or decoration without catering (or combine all services)?',
    answer:
      'Yes! You can book any single service—such as tents, chairs, tables, or stage decoration—or bundle multiple services together under one coordinated SA Food Catering & Event package.',
  },
];

export const EQUIPMENT_ADDONS: EquipmentAddon[] = [
  {
    id: 'marquee-tent',
    label: 'High-Peak Marquee Tents',
    description: 'Weatherproof white canopy tents with sidewalls',
    priceTzs: 450000,
  },
  {
    id: 'chairs-tables',
    label: 'Dressed Chairs & Banquet Tables',
    description: 'Clean banquet seating with crisp table linens',
    priceTzs: 300000,
  },
  {
    id: 'stage-backdrop',
    label: 'Stage & Custom Event Backdrop',
    description: 'Elevated platform, curved arch & floral styling',
    priceTzs: 650000,
  },
  {
    id: 'ambient-lighting',
    label: 'Ambient Uplighting & String Lights',
    description: 'Warm twilight and evening architectural lighting',
    priceTzs: 350000,
  },
  {
    id: 'service-staff',
    label: 'Dedicated Hospitality & Wait Staff',
    description: 'Uniformed buffet attendants and VIP servers',
    priceTzs: 250000,
  },
  {
    id: 'hydration-coffee',
    label: 'Kilimanjaro Coffee, Tea & Hydration Bar',
    description: 'Continuous refreshments, juices, and chilled water',
    priceTzs: 220000,
  },
];

export const BOOKING_ROUTES = [
  {
    id: 'quotation' as const,
    badge: 'Option A',
    title: 'Request a quotation',
    description:
      'Submit your event details online. Our Moshi coordination team reviews your requirements and sends you a customized quotation.',
    steps: [
      'Share event date, services, guest count & Kilimanjaro venue',
      'Our team reviews your menu, setup & logistics requirements',
      'Receive a clear, itemized quotation via WhatsApp or email',
    ],
    ctaLabel: 'Request a Quotation',
  },
  {
    id: 'deposit' as const,
    badge: 'Option B',
    title: 'Book and pay a deposit',
    description:
      'Submit your event request, receive an approved quotation, and pay the agreed deposit. Your booking becomes confirmed after payment verification and our acceptance.',
    steps: [
      'Submit event booking enquiry & review indicative estimate',
      'Receive approved quotation & agreed deposit amount',
      'Pay deposit via M-Pesa, Tigo Pesa, Airtel Money or Bank Transfer',
      'Booking officially confirmed after payment verification & acceptance',
    ],
    ctaLabel: 'Book & Pay a Deposit',
  },
];

export const INITIAL_BOOKINGS: BookingRequest[] = [
  {
    id: 'seed-1',
    reference: 'SA-2026-1042',
    route: 'deposit',
    status: 'quotation_sent',
    createdAt: '2026-11-24T09:30:00.000Z',
    customer: {
      fullName: 'Neema Mrema',
      email: 'neema.mrema@example.tz',
      phone: '+255 754 312 890',
      organization: 'Mrema Family Celebration',
      preferredContact: 'WhatsApp',
    },
    event: {
      primaryServiceId: 'weddings-private',
      additionalServiceIds: ['decoration-stage', 'catering-buffet'],
      eventDate: '2026-12-19',
      eventTime: '14:00',
      guestCount: 220,
      venue: 'Shanty Town Garden Grounds, Moshi',
      addons: ['marquee-tent', 'stage-backdrop', 'ambient-lighting'],
      specialRequirements:
        'Kilimanjaro & Swahili buffet mix, gold-and-ivory garden reception theme, dedicated VIP bridal table.',
    },
    indicativeEstimateTzs: 10100000,
    quotation: {
      totalTzs: 9850000,
      depositPercent: 30,
      depositAmountTzs: 2955000,
      notes:
        'Includes 220-guest full buffet menu, 2 high-peak marquees, curved gold floral backdrop, warm lighting, and 12 uniformed service staff.',
      issuedAt: '2026-11-25T11:15:00.000Z',
    },
  },
  {
    id: 'seed-2',
    reference: 'SA-2026-1038',
    route: 'quotation',
    status: 'submitted',
    createdAt: '2026-11-26T14:20:00.000Z',
    customer: {
      fullName: 'David Kessy',
      email: 'd.kessy@kilisummit.org',
      phone: '+255 762 884 120',
      organization: 'Kilimanjaro Tourism & Trade Forum',
      preferredContact: 'Email',
    },
    event: {
      primaryServiceId: 'corporate-conferences',
      additionalServiceIds: ['equipment-rentals'],
      eventDate: '2027-01-14',
      eventTime: '08:30',
      guestCount: 140,
      venue: 'Moshi Cooperative University Hall, Moshi',
      addons: ['hydration-coffee', 'service-staff'],
      specialRequirements:
        'Morning Kilimanjaro coffee & pastry break, executive buffet lunch with vegetarian options, afternoon refreshment service.',
    },
    indicativeEstimateTzs: 5700000,
  },
  {
    id: 'seed-3',
    reference: 'SA-2026-1019',
    route: 'deposit',
    status: 'confirmed',
    createdAt: '2026-11-18T08:00:00.000Z',
    customer: {
      fullName: 'Grace Mushi',
      email: 'grace.mushi@kilirun.tz',
      phone: '+255 713 550 204',
      organization: 'Kilimanjaro Highland Charity Run',
      preferredContact: 'WhatsApp',
    },
    event: {
      primaryServiceId: 'marathon-outdoor',
      additionalServiceIds: ['equipment-rentals'],
      eventDate: '2026-12-06',
      eventTime: '06:00',
      guestCount: 450,
      venue: 'Ushirika Stadium & Moshi Loop, Kilimanjaro',
      addons: ['marquee-tent', 'hydration-coffee'],
      specialRequirements:
        '5 hydration checkpoints, finish-line VIP pavilion tent, post-race fruit and energy breakfast catering.',
    },
    indicativeEstimateTzs: 8170000,
    quotation: {
      totalTzs: 7900000,
      depositPercent: 35,
      depositAmountTzs: 2765000,
      notes:
        'Approved marathon hospitality package including finish-line tents, hydration logistics, and post-race catering.',
      issuedAt: '2026-11-19T10:00:00.000Z',
    },
    depositPayment: {
      method: 'M-Pesa',
      transactionRef: 'TZA94K82MP1',
      amountPaidTzs: 2765000,
      payerPhoneOrAccount: '+255 713 550 204',
      submittedAt: '2026-11-20T09:12:00.000Z',
      verifiedAt: '2026-11-20T11:45:00.000Z',
    },
  },
];

export const STAFF_PASSCODE = 'SA2026';

export function formatTzs(amount: number): string {
  return `TZS ${Math.round(amount).toLocaleString('en-US')}`;
}

export function formatUsdApprox(amountTzs: number): string {
  const usd = Math.round(amountTzs / 2650);
  return `~$${usd.toLocaleString('en-US')} USD`;
}

export function calculateIndicativeEstimate(
  primaryServiceId: string,
  additionalServiceIds: string[],
  guestCount: number,
  addonIds: string[]
): number {
  const safeGuests = Math.max(10, Math.min(5000, guestCount || 50));
  const primary = SERVICES.find((s) => s.id === primaryServiceId) ?? SERVICES[0];
  let total = primary.baseRateTzs + primary.perGuestRateTzs * safeGuests;

  for (const extraId of additionalServiceIds) {
    if (extraId === primaryServiceId) continue;
    const svc = SERVICES.find((s) => s.id === extraId);
    if (svc) {
      total += svc.baseRateTzs * 0.7 + svc.perGuestRateTzs * safeGuests * 0.35;
    }
  }

  for (const addonId of addonIds) {
    const addon = EQUIPMENT_ADDONS.find((a) => a.id === addonId);
    if (addon) {
      total += addon.priceTzs;
    }
  }

  return Math.round(total / 10000) * 10000;
}
