export type PackageCategory =
  | 'umrah'
  | 'honeymoon'
  | 'seasonal-valentine'
  | 'international'
  | 'domestic'
  | 'group-family'
  | 'visa';

export type SourceFidelity = 'instagram-verified' | 'facebook-verified' | 'curated-division';

export interface PackageTier {
  label: string;
  price: string;
  roomType: string;
  highlight?: boolean;
}

export interface ItineraryDay {
  day: string;
  title: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface TravelPackage {
  slug: string;
  title: string;
  subtitle: string;
  category: PackageCategory;
  categoryLabel: string;
  route: string;
  destination: string;
  duration: string;
  price: string;
  priceNumeric: number;
  priceUnit: string;
  badge: string;
  sourceType: SourceFidelity;
  sourceNote: string;
  heroImage: string;
  gallery: string[];
  airlineOrTransit: string;
  accommodation: string;
  summary: string;
  editorialQuote: string;
  inclusions: string[];
  exclusions?: string[];
  tiers?: PackageTier[];
  itinerary: ItineraryDay[];
  bestFor: string[];
  departureNote: string;
  whatsappPrefill: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: 'Umrah & Hajj' | 'Bookings & Pricing' | 'Visas & Documents' | 'Office & Support';
}

export interface TravelerStory {
  id: string;
  travelerName: string;
  originCity: string;
  packageBooked: string;
  category: string;
  rating: number;
  quote: string;
  story: string;
  travelDate: string;
  image: string;
  verifiedLabel: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  category: 'Sacred Journeys' | 'Instagram Campaigns' | 'Islands & Romance' | 'Global Escapes' | 'Northern Pakistan';
  image: string;
  caption: string;
  routeLink?: string;
  tall?: boolean;
}

export interface VisaService {
  id: string;
  country: string;
  visaType: string;
  timeline: string;
  processingType: string;
  highlights: string[];
  documents: string[];
  note: string;
  image: string;
}

export interface TrustPillar {
  id: string;
  title: string;
  tagline: string;
  description: string;
  metric: string;
  metricLabel: string;
  iconName: string;
  image: string;
}
