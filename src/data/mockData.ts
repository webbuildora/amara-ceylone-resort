import { Room, Service, Offer, Testimonial, GalleryItem, Currency, Language } from '../types';

export const CURRENCIES: Currency[] = [
  { code: 'USD', symbol: '$', label: 'USD ($)', rateToUsd: 1.0 },
  { code: 'EUR', symbol: '€', label: 'EUR (€)', rateToUsd: 0.92 },
  { code: 'LKR', symbol: '₨', label: 'LKR (₨)', rateToUsd: 300.0 },
  { code: 'GBP', symbol: '£', label: 'GBP (£)', rateToUsd: 0.79 },
];

export const LANGUAGES: Language[] = [
  { code: 'EN', label: 'English', flag: '🇬🇧' },
  { code: 'FR', label: 'Français', flag: '🇫🇷' },
  { code: 'DE', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'ZH', label: '中文', flag: '🇨🇳' },
];

export const ROOMS: Room[] = [
  {
    id: 'reef-sanctuary-suite',
    name: 'The Reef Sanctuary Suite',
    category: 'suite',
    sqft: 1250,
    capacityAdults: 2,
    capacityChildren: 1,
    bedType: 'King Imperial Bed',
    pricePerNight: 580,
    rating: 4.9,
    images: [
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80',
    ],
    description: 'Bespoke panoramic ocean vista suite with deep soaking bath and expansive private terrace overlooking the Indian ocean.',
    longDescription: 'Perched delicately on the edge of our private cove, The Reef Sanctuary Suite offers unmatched luxury that blends contemporary minimalism with traditional Sri Lankan details. Elegant local teakwood, hand-beaten copper mirrors, and soft handloom fabrics establish an atmosphere of deep tranquility. Experience first-class services including a dedicated 24/7 personal butler, deep bath ritual arrangements, and continuous sunset champagne delivery.',
    amenities: ['Ocean View', 'Infinity Dip Pool', 'Butlers 24/7', 'Espresso Lab', 'High-Speed Wi-Fi', 'Premium Mini-Bar', 'Acoustic Sound System'],
    features: ['Private Terrace', 'Spa-style Bathroom', 'Rain Shower', 'Vintage Teak Writing Desk']
  },
  {
    id: 'ocean-plunge-villa',
    name: 'Anantara Lagoon Ocean Villa',
    category: 'villa',
    sqft: 1950,
    capacityAdults: 3,
    capacityChildren: 2,
    bedType: 'Grand Californian King',
    pricePerNight: 850,
    rating: 5.0,
    images: [
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
    ],
    description: 'Prestige overwater beachfront villa with ultra-private glass-bottom deck and private tropical temperature pool.',
    longDescription: 'Immerse yourself completely in the warm breeze of the Ceylon coast. This grand wooden-beamed villa opens up directly to a secluded powder-white sand cove. Steps lead from your elevated sun loungers directly into the shallow azure ocean waters. Featuring high cathedral vaults, an in-suite premium wellness massage room, and a bespoke zero-edge plunge pool that merges seamlessly with the oceanic horizon.',
    amenities: ['Direct Sea Access', 'Private Plunge Pool', 'Outdoor Rain Garden', 'Wellness Pad', 'Wine Vault', 'Home Cinema Center', 'Bose Surround'],
    features: ['Glass-Bottom Ocean Floor', 'In-Villa Daily Spa Treat', 'Champagne Breakfast on Water', 'Al-Fresco Living Pavilion']
  },
  {
    id: 'royal-ceylon-residence',
    name: 'Royal Ceylon Imperial Residence',
    category: 'residence',
    sqft: 3400,
    capacityAdults: 6,
    capacityChildren: 4,
    bedType: '3x Double Royal King',
    pricePerNight: 1650,
    rating: 4.98,
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80',
    ],
    description: 'Double-story luxury coastal palace offering maximum security, expansive gardens, infinity pool, and custom personal chef.',
    longDescription: 'The pinnacle of global high-end hospitality in Sri Lanka. The Royal Ceylon Imperial Residence is designed for heads of state, celebrities, and discerning multi-generational families. A walled private compound surrounded by botanical lotus ponds. Features a fully equipped culinary kitchen staffed by our Michelin-collaborator chefs, dual swimming lagoons, private massage cabanas, and custom security integrations.',
    amenities: ['Walled Private Compound', 'Twin Pool Lagoons', 'Professional Kitchen', 'Helipad Access', 'Executive Chauffeur', '24/7 Medical Guard', 'Bespoke Curated Safaris'],
    features: ['3 Integrated Master Suites', 'Custom Teatime Terrace', 'In-Compound Gym & Sauna', 'Private Beach Gateway']
  },
  {
    id: 'cinnamon-jungle-hideaway',
    name: 'Cinnamon Tropical Jungle Hideaway',
    category: 'villa',
    sqft: 1400,
    capacityAdults: 2,
    capacityChildren: 2,
    bedType: 'Floating Emperor Round Bed',
    pricePerNight: 490,
    rating: 4.85,
    images: [
      'https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=80',
    ],
    description: 'Lush forest canopy sanctuary nestled inside wild flora, with cantilever bath and active peacock watch balcony.',
    longDescription: 'Blending architectural brilliance with wilderness. Designed with local sustainable rammed earth, volcanic slate, and bamboo, this villa is perfectly embedded in the forest canopy. Rise to the morning chants of native Sri Lankan tropical birds and peacock strolls. Featuring an open-air rain lounge where jungle rainfall meets deep wellness water routines.',
    amenities: ['Forest Canopy Vistas', 'Balcony Sunset Hammock', 'Cantilever Outdoor Bath', 'Telescopic Wildlife Pad', 'Organic Coffee Corner', 'Yoga Canopy'],
    features: ['Sustainable Architectural Build', 'Living Tree Pillars', 'Open-concept Solar Hot Bath', 'Aromatherapy Diffusers']
  }
];

export const SERVICES: Service[] = [
  {
    id: 'culinary-journey',
    iconName: 'UtensilsCrossed',
    title: 'The Golden Lotus Bistro',
    description: 'Sophisticated modern gastronomy combining ancestral Sri Lankan spice formulas with French culinary precision.',
    detailedDescription: 'Savor world-class seafood, organic vegetables harvested from our garden, and the legendary Ceylon crab curry, all prepared live by award-winning chefs against the backdrop of ocean waves.',
    badge: '3 Michelin Stars Collab',
    imageUrl: 'https://images.unsplash.com/photo-1544148103-0773bf10d300?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'ayurveda-spa',
    iconName: 'Sparkles',
    title: 'Prana Ayurveda & Holistic Spa',
    description: 'Ancient Ayurvedic therapeutic rituals customized by high-pedigree practitioners to align mind and spirit.',
    detailedDescription: 'Features multi-day detox routines, customized herbal body steam boxes, warm medicinal oils hand-crafted locally, and yoga masterclasses atop our high ocean cliffs.',
    badge: 'Awards Winner 2026',
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'infinity-oasis',
    iconName: 'Waves',
    title: 'Horizon Zero-Edge Lagoon',
    description: 'An architectural dual-level heated salt-water pool that merges seamlessly with the turquoise Indian Ocean.',
    detailedDescription: 'Surrounded by custom private daybed cabanas, wet bar mixology service, and chilled fresh eucalyptus towel attendants responding instantly to any request.',
    badge: 'Scenic Highlight',
    imageUrl: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'vip-airport-transfer',
    iconName: 'PlaneTakeoff',
    title: 'VIP Chauffeur & Helicopter Access',
    description: 'Seamless premium transit from Colombo Bandaranaike International Airport in luxury Mercedes-Maybach or helicopter.',
    detailedDescription: 'Avoid any traffic with our private helicopter launchpad landing guests in 25 luxurious minutes. Or relax with custom climate-controlled Wi-Fi executive sedans with personalized beverages.',
    badge: 'Seamless Transit',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'bespoke-concierge',
    iconName: 'Compass',
    title: 'Personal Expeditions Boutique',
    description: 'Signature tailored Sri Lankan adventures curated by our chief concierge, from wild elephant safaris to tea plantation tours.',
    detailedDescription: 'Gain exclusive closed-door access to historical Buddhist monasteries, private tea-tasting sessions with estate lords, or secure yacht charters to witness blue whale migrations.',
    badge: 'Bespoke Curated',
    imageUrl: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'beachfront-celebrations',
    iconName: 'Wine',
    title: 'Gala Sunset Arenas',
    description: 'High-end structural environments designed for oceanfront weddings, premium galas, or executive retreats.',
    detailedDescription: 'Our professional production team supports premium floral curations, deep spatial acoustic layouts, and bespoke local cultural dance presentations for memorable luxury benchmarks.',
    badge: 'Stunning Locations',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80'
  }
];

export const GALLERY_PHOTOS: GalleryItem[] = [
  {
    id: 'g1',
    url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
    category: 'pool',
    title: 'Sunset Floating Lagoon',
    description: 'A glass of champagne by our heated salt-water pool as the Indian ocean turns amber violet.'
  },
  {
    id: 'g2',
    url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80',
    category: 'rooms',
    title: 'The Sanctuary Master Suite',
    description: 'Handcrafted Ceylon teak furniture styled around panoramic picture windows.'
  },
  {
    id: 'g3',
    url: 'https://images.unsplash.com/photo-1544148103-0773bf10d300?auto=format&fit=crop&w=800&q=80',
    category: 'dining',
    title: 'Gourmet Teak Garden Pavilion',
    description: 'Elegant candlelit sea-breeze dinner pairing Sri Lankan legacy curries with global gold labels.'
  },
  {
    id: 'g4',
    url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
    category: 'pool',
    title: 'Lagoon Lounge Spa Beds',
    description: 'Overwater wooden wellness decks where morning sea mist complements premium massages.'
  },
  {
    id: 'g5',
    url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    category: 'events',
    title: 'Coconut Grove Sunset Wedlock',
    description: 'Minimal oceanic designs welcoming lifetime bonds beneath tropical palms.'
  },
  {
    id: 'g6',
    url: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80',
    category: 'rooms',
    title: 'Anantara Lagoon Villa Entrance',
    description: 'Step directly from your private temperature-controlled pool on to pure white seashore sands.'
  },
  {
    id: 'g7',
    url: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80',
    category: 'events',
    title: 'Ceylon High-Tea Summit',
    description: 'Executive leadership events paired with premium organic highlands tea.'
  },
  {
    id: 'g8',
    url: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80',
    category: 'dining',
    title: 'Coral Reef Mixology Bar',
    description: 'Sip exotic tropical fruits fermented with island spices under starlight.'
  },
  {
    id: 'g9',
    url: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
    category: 'pool',
    title: 'Seclusive Ocean Dip Horizon',
    description: 'Our infinity pool that appears to merge seamlessly with the vastness of the Indian Ocean.'
  },
  {
    id: 'g10',
    url: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=800&q=80',
    category: 'rooms',
    title: 'Imperial Living Sanctuary',
    description: 'Sophisticated open-concept lounge styled in deep rich teak, earth-toned terracotta and gold.'
  },
  {
    id: 'g11',
    url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
    category: 'dining',
    title: 'Curated Beach Banquets',
    description: 'Bespoke shoreline seafood platters prepared with rare freshly-ground Ceylon spices.'
  },
  {
    id: 'g12',
    url: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=800&q=80',
    category: 'events',
    title: 'Starlit Shoreline Soirée',
    description: 'An elegant open-sky setting designed for elite keynotes, sunset vows or premium celebrations.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    author: 'Lady Charlotte Vane',
    country: 'United Kingdom',
    flagCode: 'GB',
    rating: 5,
    text: 'Amara Ceylon is completely transcendent. The architecture is a love letter to the ocean. Our butler, Dinesh, customized everyday experiences flawlessly, from fresh mango morning tea to sunset boat charters.',
    stayDate: 'April 2026',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 't2',
    author: 'Maximilian Sterling',
    country: 'Switzerland',
    flagCode: 'CH',
    rating: 5,
    text: 'A true masterclass in silent luxury. The wellness spa utilizes rare Ayurvedic oils that cured my sleep troubles instantly. Dining at Golden Lotus rivaled my favorites in Copenhagen & Tokyo.',
    stayDate: 'May 2026',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 't3',
    author: 'Dr. Hiroshi Sato',
    country: 'Japan',
    flagCode: 'JP',
    rating: 5,
    text: 'An architectural masterpiece of concrete, wood and sea views. Highly responsive, intelligent personnel. The integration of local eco-systems inside the private canopy villas sets a new global benchmark.',
    stayDate: 'March 2026',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 't4',
    author: 'Duchess Albertine de Rohan',
    country: 'France',
    flagCode: 'FR',
    rating: 5,
    text: 'The absolute pinnacle of luxury on the Indian Ocean. The private culinary kitchen created bespoke menus tailored perfectly to our dietary wishes. Truly an elite tropical dreamscape.',
    stayDate: 'January 2026',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 't5',
    author: 'Christian Lindquist',
    country: 'Germany',
    flagCode: 'DE',
    rating: 5,
    text: 'Impeccable service, absolute privacy, and sensational food. Having a dedicated 24/7 butler changed everything. We enjoyed organic tea-tastings and helicopter rides above the majestic coast.',
    stayDate: 'February 2026',
    avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 't6',
    author: 'Mei-Ling Chen',
    country: 'China',
    flagCode: 'CN',
    rating: 5,
    text: 'An outstanding beachfront sanctuary. From the moment we stepped into the private Maybach transport, the hospitality was flawless. The ocean views from our villa bed are forever etched in my mind.',
    stayDate: 'May 2026',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80'
  }
];

export const OFFERS: Offer[] = [
  {
    id: 'early-bird-estate',
    title: 'Early Autumn Oasis Escape',
    discount: '20% SAVINGS',
    tag: 'LIMITED COMPLIMENTARIES',
    description: 'Secure your ocean sanctuary 60 days in advance and unlock full Michelin dinners, roundtrip VIP chauffeur airport transit, and unlimited Ayurvedic spa upgrades.',
    imageUrl: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
    promoCode: 'CEYLON20',
    expiryHours: 48
  },
  {
    id: 'honeymoon-indulgence',
    title: 'Sensory Island Romance Package',
    discount: '15% SAVINGS',
    tag: 'BEST FOR COUPLES',
    description: 'Stay for 4 nights in our Lagoon Villa and pay for 3. Includes private candlelight marine dining cove setup, pre-arrival rose oil baths, and champagne helicopters.',
    imageUrl: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80',
    promoCode: 'HONEYMOON15',
    expiryHours: 72
  },
  {
    id: 'early-escape-deal',
    title: 'Elite Wellness Retreat Sanctuary',
    discount: '10% DISCOUNT',
    tag: 'WELLNESS INTEGRATED',
    description: 'Secure an immersive Ayurvedic private residency escape. Includes tailor-made daily health menus, herbal masterclasses, and private sunrise yoga sessions.',
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
    promoCode: 'EARLYBIRD10',
    expiryHours: 120
  }
];

export const NEARBY_ATTRACTIONS = [
  {
    name: 'Ancient Galle Fort (UNESCO)',
    distance: '15 mins drive',
    description: 'A glorious 16th-century fortress city combining European architecture and Sri Lankan heritage.'
  },
  {
    name: 'Yala National Park Safari',
    distance: '90 mins helicopter / 2h drive',
    description: 'Spectacular jungle reserve hosting the worlds densest leopards populations and wild elephant packs.'
  },
  {
    name: 'Mirissa Blue Whale Sanctuary',
    distance: '20 mins speedboat',
    description: 'Exclusive deep marine canyons where giant blue whales and dolphins return year-round.'
  },
  {
    name: 'Handunugoda Organic Tea Estate',
    distance: '30 mins drive',
    description: 'Celebrated gardens farming the world-famous Virgin White Tea untouched by human hands.'
  }
];

export const WHY_CHOOSE_US = [
  {
    id: 'w1',
    title: 'Top-Five Indian Ocean Resort',
    description: 'Ranked internationally for outstanding luxury standards, bespoke private cove coastline and 4.9+ stars review.',
    iconName: 'Award'
  },
  {
    id: 'w2',
    title: 'Guaranteed Best Rate Directly',
    description: 'Secure your booking directly with us for exclusive access to premium suites, high-floor upgrades and raw discounts.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'w3',
    title: 'Complimentary Organic Breakfasts',
    description: 'Begin every tropical morning with wild forest fruit platters, vintage high highlands tea, and gourmet hot bakes.',
    iconName: 'Coffee'
  },
  {
    id: 'w4',
    title: 'Flexible Elite Cancellation',
    description: 'Plans change securely; cancel up to 72 hours before arrival with 100% full return—guarantee fee-free changes.',
    iconName: 'CalendarRange'
  }
];
