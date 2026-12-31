const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatINR(amount) {
  return inrFormatter.format(amount);
}

export const SITE = {
  name: 'Fusion Fit',
  branch: 'Hazratganj, Lucknow',
  category: 'Gym and fitness centre',
  tagline: 'Cardio, strength training, free weights and sauna on Ashok Marg, Hazratganj.',
  rating: {
    value: '4.7',
    scale: '5',
    reviewCount: 563,
  },
  contact: {
    phoneDisplay: '+91 91291 33331',
    phoneHref: 'tel:+919129133331',
    whatsappNumber: '919129133331',
    whatsappHref:
      'https://wa.me/919129133331?text=Hello%20Fusion%20Fit%20Hazratganj%2C%20I%20would%20like%20to%20enquire%20about%20membership%20details%20and%20visiting%20the%20gym.',
    whatsappMembershipHref:
      'https://wa.me/919129133331?text=Hello%20Fusion%20Fit%20Hazratganj%2C%20could%20you%20please%20share%20joining%20details%20for%20your%20membership%20plans%3F',
  },
  address: {
    line1: '2nd Floor, 12, Ashok Marg',
    landmark: 'Behind Tata Motors, Prem Nagar',
    locality: 'Hazratganj, Lucknow',
    region: 'Uttar Pradesh 226001',
    full: '2nd Floor, 12, Ashok Marg, behind Tata Motors, Prem Nagar, Hazratganj, Lucknow, Uttar Pradesh 226001',
    streetAddress: '2nd Floor, 12, Ashok Marg, behind Tata Motors, Prem Nagar',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    postalCode: '226001',
    country: 'IN',
  },
  maps: {
    directionsHref:
      'https://www.google.com/maps/search/?api=1&query=Fusion+Fit+Gym+12+Ashok+Marg+Prem+Nagar+Hazratganj+Lucknow+Uttar+Pradesh+226001',
    embedSrc:
      'https://maps.google.com/maps?q=Fusion+Fit,+12+Ashok+Marg,+Prem+Nagar,+Hazratganj,+Lucknow,+Uttar+Pradesh+226001&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
  hours: [
    {
      days: 'Monday to Saturday',
      shortDays: 'Mon–Sat',
      time: '6:00 AM – 11:30 PM',
      opens: '06:00',
      closes: '23:30',
      schemaDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    },
    {
      days: 'Sunday',
      shortDays: 'Sun',
      time: '8:00 AM – 4:00 PM',
      opens: '08:00',
      closes: '16:00',
      schemaDays: ['Sunday'],
    },
  ],
  media: {
    heroVideo: '/videos/fusion-fit-hero.mp4',
    heroPoster: '/images/fusion-fit/main-gym-floor.jpg',
    mainFloor: '/images/fusion-fit/main-gym-floor.jpg',
    freeWeights: '/images/fusion-fit/free-weights-bench-zone.jpg',
    strengthFloor: '/images/fusion-fit/strength-machines-floor.jpg',
    benchPress: '/images/fusion-fit/bench-press-barbell.jpg',
    cardio: '/images/fusion-fit/cardio-ellipticals.jpg',
    openFloor: '/images/fusion-fit/functional-studio-floor.jpg',
    community: '/images/fusion-fit/members-group-session.jpg',
  },
  membershipPlans: [
    {
      id: '1-month',
      duration: '1 Month',
      months: 1,
      price: 3000,
      lowestMonthly: false,
    },
    {
      id: '3-months',
      duration: '3 Months',
      months: 3,
      price: 8000,
      lowestMonthly: false,
    },
    {
      id: '6-months',
      duration: '6 Months',
      months: 6,
      price: 12000,
      lowestMonthly: false,
    },
    {
      id: '12-months',
      duration: '12 Months',
      months: 12,
      price: 15000,
      lowestMonthly: true,
    },
  ],
  verifiedFacilities: [
    {
      id: 'cardio',
      name: 'Cardio equipment',
      summary: 'Dedicated machines for endurance and warm-ups.',
    },
    {
      id: 'strength',
      name: 'Strength training equipment',
      summary: 'Full-body resistance machines.',
    },
    {
      id: 'dumbbells',
      name: 'Dumbbells',
      summary: 'Free-weight rack for compound and accessory lifts.',
    },
    {
      id: 'barbells',
      name: 'Barbells',
      summary: 'Standard barbell setups for strength progression.',
    },
    {
      id: 'bench-press',
      name: 'Bench press',
      summary: 'Dedicated bench press stations.',
    },
    {
      id: 'weight-plates',
      name: 'Weight plates',
      summary: 'Organised plates for barbells and loaded stations.',
    },
    {
      id: 'sauna',
      name: 'Sauna',
      summary: 'On-site sauna for post-workout recovery.',
    },
    {
      id: 'lockers',
      name: 'Lockers',
      summary: 'Storage for personal belongings while training.',
    },
    {
      id: 'showers',
      name: 'Showers and restrooms',
      summary: 'Clean showers and restrooms on site.',
    },
    {
      id: 'parking',
      name: 'Parking',
      summary: 'Parking access on Ashok Marg.',
    },
  ],
  reviewThemes: [
    {
      title: 'Cleanliness',
      note: 'Well-kept floor and shared areas.',
    },
    {
      title: 'Well-maintained equipment',
      note: 'Reliable cardio, strength and free-weight gear.',
    },
    {
      title: 'Helpful trainers',
      note: 'Approachable guidance on the training floor.',
    },
    {
      title: 'Friendly staff',
      note: 'Welcoming front-desk and floor team.',
    },
    {
      title: 'Spacious environment',
      note: 'Comfortable room between training zones.',
    },
  ],
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Facilities', href: '/facilities' },
    { label: 'Membership', href: '/membership' },
    { label: 'Contact', href: '/contact' },
  ],
};

export function planWhatsAppHref(plan) {
  const msg = `Hello Fusion Fit Hazratganj, I would like to enquire about the ${plan.duration} membership (${formatINR(plan.price)}).`;
  return `https://wa.me/${SITE.contact.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

/**
 * Generates Schema.org ExerciseGym JSON-LD using strictly verified business information.
 */
export function buildLocalBusinessSchema(canonicalUrl) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ExerciseGym',
    name: SITE.name,
    telephone: '+919129133331',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.streetAddress,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    openingHoursSpecification: SITE.hours.map((entry) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: entry.schemaDays,
      opens: entry.opens,
      closes: entry.closes,
    })),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: SITE.rating.value,
      bestRating: SITE.rating.scale,
      reviewCount: SITE.rating.reviewCount,
    },
    amenityFeature: SITE.verifiedFacilities.map((facility) => ({
      '@type': 'LocationFeatureSpecification',
      name: facility.name,
      value: true,
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Membership Plans',
      itemListElement: SITE.membershipPlans.map((plan) => ({
        '@type': 'Offer',
        name: `${plan.duration} Membership`,
        price: plan.price,
        priceCurrency: 'INR',
      })),
    },
    hasMap: SITE.maps.directionsHref,
  };

  if (canonicalUrl) {
    schema.url = canonicalUrl;
  }

  return schema;
}
