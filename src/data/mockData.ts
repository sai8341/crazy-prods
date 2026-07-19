export interface Room {
  id: string;
  name: string;
  price: number;
  rating: number;
  reviews: number;
  beds: string;
  extraBeds: string;
  bathrooms: number;
  balcony: boolean;
  image: string;
  description: string;
  amenities: string[];
}

export interface DanceClass {
  id: string;
  name: string;
  tagline: string;
  description: string;
  schedule: string;
}

export interface FitnessProgram {
  id: string;
  name: string;
  tagline: string;
  description: string;
  schedule: string;
}

export interface EventService {
  id: string;
  name: string;
  tagline: string;
  description: string;
}

export const ROOMS: Room[] = [
  {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    price: 2500,
    rating: 4.7,
    reviews: 95,
    beds: '1 Queen Bed',
    extraBeds: 'No Extra Bed',
    bathrooms: 1,
    balcony: false,
    image: 'https://images.unsplash.com/photo-1611891487122-207579d67d98?auto=format&fit=crop&w=600&q=80',
    description: 'Perfect for couples and solo travelers looking for a comfortable stay closer to nature.',
    amenities: ['AC', 'TV', 'Wi-Fi', 'Parking', 'Hot Water']
  },
  {
    id: 'family-suite',
    name: 'Family Suite',
    price: 4000,
    rating: 4.8,
    reviews: 120,
    beds: '1 King Bed',
    extraBeds: '1 Extra Bed',
    bathrooms: 2,
    balcony: true,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80',
    description: 'Spacious vintage suites designed for families, featuring modern amenities with direct pool access.',
    amenities: ['AC', 'TV', 'Wi-Fi', 'Parking', 'Hot Water']
  },
  {
    id: 'premium-villa',
    name: 'Premium Villa',
    price: 6000,
    rating: 4.9,
    reviews: 80,
    beds: '2 King Beds',
    extraBeds: '2 Extra Beds',
    bathrooms: 3,
    balcony: true,
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=600&q=80',
    description: 'Luxurious private wooden villa built in traditional Kerala style, offering unmatched privacy and forest views.',
    amenities: ['AC', 'TV', 'Wi-Fi', 'Parking', 'Hot Water', 'Private Pool', 'Kitchen']
  },
  {
    id: 'group-cottage',
    name: 'Group Cottage',
    price: 3000,
    rating: 4.6,
    reviews: 64,
    beds: '4 Single Beds',
    extraBeds: '1 Extra Bed',
    bathrooms: 2,
    balcony: true,
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80',
    description: 'Cosy log-cabin cottage designed for friend groups and corporate getaways.',
    amenities: ['AC', 'TV', 'Wi-Fi', 'Parking', 'Hot Water']
  }
];

export const DANCE_CLASSES: DanceClass[] = [
  {
    id: 'western',
    name: 'Western Dance',
    tagline: 'Style. Swag. Attitude.',
    description: 'Learn hip-hop, locking, popping, and urban choreography from certified professionals.',
    schedule: 'Mon - Fri | 5:00 PM - 6:30 PM'
  },
  {
    id: 'folk',
    name: 'Folk Dance',
    tagline: 'Feel the Culture.',
    description: 'Connect with local roots through energetic folk dances of India, including Garba, Bhangra, and regional arts.',
    schedule: 'Sat - Sun | 9:00 AM - 11:00 AM'
  },
  {
    id: 'classical',
    name: 'Semi Classical',
    tagline: 'Grace in Every Move.',
    description: 'A blend of traditional classical gestures and modern rhythms. Learn expressions, mudras, and elegant footwork.',
    schedule: 'Mon - Wed | 6:30 PM - 7:30 PM'
  },
  {
    id: 'freestyle',
    name: 'Freestyle',
    tagline: 'Express Yourself.',
    description: 'No bounds, no strict structures. Develop your own dance vocabulary and rhythm flow.',
    schedule: 'Thu - Fri | 7:30 PM - 8:30 PM'
  },
  {
    id: 'kids',
    name: 'Kids Dance',
    tagline: 'Fun • Learn • Grow.',
    description: 'Tailored for kids aged 5-12 to build flexibility, spatial awareness, and love for movement.',
    schedule: 'Sat - Sun | 4:00 PM - 5:30 PM'
  }
];

export const FITNESS_PROGRAMS: FitnessProgram[] = [
  {
    id: 'zumba',
    name: 'Zumba Fitness',
    tagline: 'Dance. Burn. Repeat.',
    description: 'High-energy cardiovascular workout combining Latin dance steps with aerobic exercises. Melt calories in style.',
    schedule: 'Mon - Fri | 6:00 AM - 7:00 AM'
  },
  {
    id: 'morning-fitness',
    name: 'Morning Fitness',
    tagline: 'Start Your Day Right.',
    description: 'A complete functional and strength training program to boost metabolism and flexibility early in the day.',
    schedule: 'Mon - Sat | 7:00 AM - 8:00 AM'
  },
  {
    id: 'weight-training',
    name: 'Weight Training',
    tagline: 'Stronger Every Day.',
    description: 'Targeted resistance training to build muscle density, core strength, and physical endurance under professional spotters.',
    schedule: 'Mon - Fri | 5:30 PM - 7:00 PM & 7:00 PM - 8:30 PM'
  },
  {
    id: 'personal-training',
    name: 'Personal Training',
    tagline: 'Train with Experts.',
    description: '1-on-1 coaching customized completely to your fitness goals, body composition, and dietary plans.',
    schedule: 'Flexible Timings (Pre-booked slots)'
  }
];

export const EVENT_SERVICES: EventService[] = [
  {
    id: 'weddings',
    name: 'Weddings',
    tagline: 'Make it Grand.',
    description: 'Traditional and destination wedding planning from stage decoration to catering and sound setups.'
  },
  {
    id: 'engagements',
    name: 'Engagements',
    tagline: 'Celebrate Love.',
    description: 'Intimate pre-wedding ceremonies arranged with custom themes and floral decors.'
  },
  {
    id: 'birthdays',
    name: 'Birthday Parties',
    tagline: 'Memorable Moments.',
    description: 'Vibrant theme layouts, activity planning, photography, and cake setups for children and adults.'
  },
  {
    id: 'stage-shows',
    name: 'Stage Shows',
    tagline: 'Live • Dance • Entertainment.',
    description: 'Technical, lighting, sound design, artist line-up management for large dance shows and festivals.'
  },
  {
    id: 'corporate-events',
    name: 'Corporate Events',
    tagline: 'Professional & Perfect.',
    description: 'Flawless product launches, conferences, team building galas, and stage designs.'
  }
];
