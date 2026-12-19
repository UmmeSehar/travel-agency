/**
 * Verified Brand & Contact Data extracted directly from:
 * - Instagram: https://www.instagram.com/exotic_travelntours?dmpr=NmI1dHhwNDlzZThk&utm_source=qr
 * - Facebook: https://www.facebook.com/xotictravelandtours
 */
export const BRAND = {
  name: 'Exotic Travel & Tours',
  shortName: 'Exotic Travels',
  tagline: 'One Stop For Your All Travel Needs!',
  extendedTagline: 'One Stop Shop For All Your Travel Needs!',
  logoMotto: "Let's Go — Travel Like Never Before",
  sacredMotto: 'Your Sacred Journey, Our Trusted Guidance.',
  logoPath: '/images/exotic-logo.png',
  website: 'www.exotictravelntours.com',
  websiteUrl: 'https://www.exotictravelntours.com',
  instagramHandle: '@exotic_travelntours',
  instagramUrl:
    'https://www.instagram.com/exotic_travelntours?dmpr=NmI1dHhwNDlzZThk&utm_source=qr',
  facebookHandle: 'xotictravelandtours',
  facebookUrl: 'https://www.facebook.com/xotictravelandtours',
  primaryWhatsAppDisplay: '+92 324 1282633',
  primaryWhatsAppDigits: '923241282633',
  primaryEmail: 'info@exotictravelntours.com',
  secondaryEmail: 'info@exotictraveltours.com',
  verifiedPhones: [
    { label: 'WhatsApp & Online Inquiry Desk', display: '+92 324 1282633', href: 'tel:+923241282633' },
    { label: 'Booking Desk 1', display: '+92 345 3337700', href: 'tel:+923453337700' },
    { label: 'Booking Desk 2', display: '+92 321 3824236', href: 'tel:+923213824236' },
    { label: 'Booking Desk 3', display: '+92 328 0159088', href: 'tel:+923280159088' },
  ],
  address: {
    line1: 'Plot 10G, PECHS Block 6',
    line2: 'Near Hotel Faran, Behind Bank of Punjab, Main Nursery',
    line3: 'Shahra-e-Faisal, Karachi, Pakistan (74400)',
    short: 'Plot 10G, PECHS Block 6, Shahra-e-Faisal, Karachi',
    mapsQuery:
      'Plot 10G PECHS Block 6 Near Hotel Faran Behind Bank of Punjab Main Nursery Shahra E Faisal Karachi',
  },
  officeHours: 'Monday – Saturday: 10:00 AM – 9:00 PM (PKT)',
  webhookNote:
    'This inquiry interface is UI-ready for live email or webhook automation once visual sign-off is complete. For immediate booking assistance, connect directly with our Karachi team on WhatsApp.',
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const text =
    customMessage ??
    "Assalam-o-Alaikum Exotic Travel & Tours! I'd like to inquire about your latest travel packages and departures.";
  return `https://wa.me/${BRAND.primaryWhatsAppDigits}?text=${encodeURIComponent(text)}`;
}

export function getContactInquiryUrl(packageName?: string, category?: string): string {
  const params = new URLSearchParams();
  if (packageName) params.set('package', packageName);
  if (category) params.set('category', category);
  const qs = params.toString();
  return qs ? `/contact?${qs}` : '/contact';
}
