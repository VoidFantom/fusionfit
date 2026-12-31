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
      'https://wa.me/919129133331?text=Hello%20Fusion%20Fit%20Hazratganj%2C%20could%20you%20please%20share%20current%20membership%20options%20and%20fees%3F',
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
  verifiedFacilities: [
    {
      id: 'cardio',
      name: 'Cardio equipment',
      summary: 'Dedicated machines for endurance work, warm-ups and steady conditioning.',
    },
    {
      id: 'strength',
      name: 'Strength training equipment',
      summary: 'Resistance machines supporting full-body strength sessions across muscle groups.',
    },
    {
      id: 'dumbbells',
      name: 'Dumbbells',
      summary: 'Free-weight dumbbells for unilateral pressing, pulling and accessory training.',
    },
    {
      id: 'barbells',
      name: 'Barbells',
      summary: 'Standard barbell setups suited to compound lifts and progressive strength work.',
    },
    {
      id: 'bench-press',
      name: 'Bench press',
      summary: 'Bench press stations paired with barbells and weight plates.',
    },
    {
      id: 'weight-plates',
      name: 'Weight plates',
      summary: 'Range of weight plates ready to load across bars and plate-loaded stations.',
    },
    {
      id: 'sauna',
      name: 'Sauna',
      summary: 'On-site sauna available to unwind and recover after training.',
    },
    {
      id: 'lockers',
      name: 'Lockers',
      summary: 'Locker space so belongings stay secure during your workout.',
    },
    {
      id: 'showers',
      name: 'Showers and restrooms',
      summary: 'Clean shower and restroom facilities for members heading straight out after training.',
    },
    {
      id: 'parking',
      name: 'Parking',
      summary: 'Parking access available for visitors coming to Ashok Marg.',
    },
  ],
  reviewThemes: [
    {
      title: 'Cleanliness',
      note: 'Reviewers frequently note clean training areas and well-kept shared spaces.',
    },
    {
      title: 'Well-maintained equipment',
      note: 'Regularly praised for keeping cardio, strength and free-weight gear in reliable working order.',
    },
    {
      title: 'Helpful trainers',
      note: 'Visitors mention approachable trainers willing to assist on the floor.',
    },
    {
      title: 'Friendly staff',
      note: 'Front-desk and floor staff are consistently described as welcoming and courteous.',
    },
    {
      title: 'Spacious environment',
      note: 'Members appreciate having comfortable room to move between zones while training.',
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
    hasMap: SITE.maps.directionsHref,
  };

  if (canonicalUrl) {
    schema.url = canonicalUrl;
  }

  return schema;
}
