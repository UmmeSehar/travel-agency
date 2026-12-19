import { FaqItem, GalleryItem, TravelerStory, TrustPillar, VisaService } from '../types/travel';

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: 'verified-packages',
    title: 'Transparent Verified Deals',
    tagline: 'Real Hotels. Real Airlines. Zero Hidden Surprises.',
    description:
      'Every Umrah fare, hotel name (Funduq Bilal, Mather Elite, Elaf Quba, Burj Muwaddah), airline (Saudia, Emirates, Gulf), and room sharing tier is shared upfront in writing before you book.',
    metric: '100%',
    metricLabel: 'Written Inclusion Clarity',
    iconName: 'ShieldCheck',
    image: '/images/visa-ready.jpg',
  },
  {
    id: 'fast-visa-desk',
    title: 'Fast-Track E-Visa & Nusuk Desk',
    tagline: 'Document Audited Before Submission',
    description:
      'Our Karachi visa specialists verify your passport validity, Meningitis ACYW & Polio certificates, and Nusuk hotel BRNs to eliminate preventable delays.',
    metric: '3–7 Days',
    metricLabel: 'Typical Umrah E-Visa Turnaround',
    iconName: 'FileCheck2',
    image: '/images/visa-passports.jpg',
  },
  {
    id: 'karachi-office',
    title: 'Physical Karachi Headquarters',
    tagline: 'Walk In, Sit Down, Plan With Real People',
    description:
      'Visit our dedicated travel advisors right off Shahra-e-Faisal at Plot 10G, PECHS Block 6, Near Hotel Faran. Inspect hotel options face-to-face with your family.',
    metric: 'PECHS',
    metricLabel: 'Shahra-e-Faisal, Karachi',
    iconName: 'MapPin',
    image: '/images/karachi-coast.jpg',
  },
  {
    id: 'group-expertise',
    title: 'Family & Group Escort Care',
    tagline: 'From 2 Travelers to 50+ Pilgrims',
    description:
      'We coordinate shared floors, connected rooms, group check-in counters, and patient spiritual or tour escorts so elders and first-time flyers feel cared for.',
    metric: '4 Tiers',
    metricLabel: 'Sharing · Quad · Triple · Double',
    iconName: 'Users',
    image: '/images/madinah-sunrise.jpg',
  },
  {
    id: 'one-stop-shop',
    title: 'One Stop For All Travel Needs',
    tagline: 'Sacred Journeys & Global Escapes Under One Roof',
    description:
      'Whether it is Umrah, Hajj 2027, a Maldives honeymoon, a Baku holiday, Hunza flights from Karachi, or UAE/Turkey visas — one trusted team handles everything.',
    metric: '15+',
    metricLabel: 'Global & Northern Routes',
    iconName: 'Globe2',
    image: '/images/dubai-skyline.jpg',
  },
  {
    id: 'whatsapp-speed',
    title: 'Instant WhatsApp & 3 Booking Lines',
    tagline: 'Human Answers Within Minutes',
    description:
      'Reach us effortlessly on WhatsApp (+92 324 1282633) or our booking desks (+92 345 3337700, +92 321 3824236, +92 328 0159088) seven days a week.',
    metric: '7 Days',
    metricLabel: 'Active Booking Support',
    iconName: 'MessageCircle',
    image: '/images/airport-terminal.jpg',
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    category: 'Umrah & Hajj',
    question: 'Which verified Umrah packages are currently featured by Exotic Travel & Tours?',
    answer:
      'Our featured departures include the 15 Days Promo Umrah Package by Saudia Airlines (Rs. 260,000/- per person with Funduq Bilal Makkah & Elaf Quba / Burj Muwaddah Madinah), New Year 2027 15-Day Umrah (Rs. 325,000/- with Mather Elite Makkah & Elaf Quba Madinah), Ramadan Umrah (starting Rs. 399,999/- for 4 Nights Makkah & 10 Nights Madinah), plus Rabi Ul Awwal, Moharram, and Hajj 2027 advance bookings.',
  },
  {
    category: 'Umrah & Hajj',
    question: 'What is included in Exotic Travels Umrah packages?',
    answer:
      'Every Umrah package includes official Saudi Umrah Visa (E-Visa Fast Track), return airline tickets, comfortable Makkah & Madinah hotel accommodation, full air-conditioned ground transportation, guided Makkah & Madinah Ziyarat tours, and dedicated ground assistance.',
  },
  {
    category: 'Umrah & Hajj',
    question: 'How do Sharing, Quad, Triple, and Double room tiers work?',
    answer:
      'We offer flexible room allocations to fit your family and budget: Sharing (starting Rs. 260,000/- on Moharram/Promo departures), Quads (4 beds per room), Triples (3 beds per room), and Double (2 beds per room for couples). Exact per-tier rates are confirmed transparently on your written quotation.',
  },
  {
    category: 'Visas & Documents',
    question: 'How long does Saudi Umrah E-Visa or UAE/Turkey visa processing take?',
    answer:
      'Saudi Umrah E-Visas typically process in 3 to 7 working days once your 6+ month passport, white-background photos, CNIC, Meningitis ACYW, and Polio OPV certificates are submitted. UAE tourist visas typically take 3–5 working days and Azerbaijan e-Visas take 3–5 working days.',
  },
  {
    category: 'Bookings & Pricing',
    question: 'Can I customize an Umrah, Honeymoon, International, or Northern Pakistan tour?',
    answer:
      'Absolutely! Alongside our scheduled group departures, our PECHS Karachi team crafts tailor-made itineraries for honeymoon couples, joint families, corporate teams, and private northern Pakistan tours (Hunza, Skardu, Swat).',
  },
  {
    category: 'Office & Support',
    question: 'Where is the Exotic Travel & Tours office located in Karachi?',
    answer:
      'Visit our team directly at Plot 10G, PECHS Block 6, Near Hotel Faran, Behind Bank of Punjab, Main Nursery, Shahra-e-Faisal, Karachi (Monday–Saturday, 10:00 AM – 9:00 PM). You can also message WhatsApp +92 324 1282633 anytime.',
  },
];

export const VISA_SERVICES: VisaService[] = [
  {
    id: 'saudi-umrah',
    country: 'Saudi Arabia (Umrah & Tourist)',
    visaType: 'Umrah E-Visa Fast Track & Nusuk Compliance',
    timeline: '3–7 Working Days',
    processingType: 'Electronic / Nusuk Masar',
    highlights: [
      'Included in all Exotic Travels Umrah packages',
      'Nusuk-registered hotel BRN verification handled in-house',
      'Mandatory Saudi medical insurance bundled',
      'Family group & overseas Pakistani (NICOP) guidance',
    ],
    documents: [
      'Machine-readable passport valid for at least 6 months',
      '2 recent white-background photographs (3.5 × 4.5 cm)',
      'CNIC / B-Form copy',
      'Meningitis ACYW-135 & Polio OPV vaccination certificates',
    ],
    note: 'Submit documents 2–3 weeks before departure for smooth Nusuk processing.',
    image: '/images/madinah-green-dome.jpg',
  },
  {
    id: 'uae-dubai',
    country: 'United Arab Emirates (Dubai & Abu Dhabi)',
    visaType: '30-Day & 60-Day Tourist Visa',
    timeline: '3–5 Working Days',
    processingType: 'Electronic Visa',
    highlights: [
      '30-day & 60-day single/multiple entry tourist visas',
      'Express 24–48 hour options available for urgent travel',
      'Direct coordination with Emirates & FlyDubai bookings',
    ],
    documents: [
      'Passport color scan (6+ months validity)',
      'White-background studio photograph',
      'CNIC copy (NICOP/POC if applying from overseas)',
      'Confirmed return flight ticket & hotel booking',
    ],
    note: 'Timelines depend on ICA/EVOA approval.',
    image: '/images/dubai-skyline.jpg',
  },
  {
    id: 'turkey-azerbaijan',
    country: 'Turkey & Azerbaijan (Baku)',
    visaType: 'E-Visa & Consular Consultation',
    timeline: '5–15 Working Days',
    processingType: 'E-Visa & File Filing',
    highlights: [
      'Streamlined group & family filing for Azerbaijan Baku trips',
      'Complete Turkey tourist file, cover letter & appointment support',
      'Verifiable flight & hotel itinerary preparation included',
    ],
    documents: [
      'Original passport + previous travel history copies',
      '6-month bank statement & business/employment letter',
      '2 biometric photographs & CNIC copy',
      'Confirmed Exotic Travels flight & hotel itinerary',
    ],
    note: 'Every application is pre-audited at our PECHS Karachi office.',
    image: '/images/baku-flame.jpg',
  },
  {
    id: 'uk-schengen-usa-canada',
    country: 'UK, Schengen, Canada & USA',
    visaType: 'Tourist, Family Visit & Business Visa Guidance',
    timeline: '3–6 Weeks',
    processingType: 'Documentation & Interview Prep',
    highlights: [
      'Structured cover letters, financial alignment & travel plans',
      'VFS / Embassy appointment scheduling support',
      'Mock interview readiness coaching for US & UK applicants',
    ],
    documents: [
      'Valid passport + complete travel history',
      'Verifiable bank statements, tax/business & employment proof',
      'Family tie, property & sponsor documentation',
      'Purpose-specific invitation & confirmed bookings',
    ],
    note: 'Final visa approval rests solely with the respective embassy or consulate.',
    image: '/images/istanbul-bosphorus.jpg',
  },
];

export const TRAVELER_STORIES: TravelerStory[] = [
  {
    id: 'story-1',
    travelerName: 'Tariq & Family (6 Members)',
    originCity: 'DHA & PECHS, Karachi',
    packageBooked: 'New Year Umrah 2027 — 15 Days (Mather Elite & Elaf Quba)',
    category: 'Umrah & Family',
    rating: 5,
    quote:
      'Having our elderly mother travel with us was our biggest worry, yet Exotic Travels made every airport transfer, wheelchair assistance, and hotel check-in effortless.',
    story:
      'We visited the PECHS Block 6 office in person before booking six seats (two quads and one double). The team clearly explained shuttle timings for Mather Elite Makkah and Elaf Quba Madinah, and verified all our Meningitis & Polio certificates before submission. Our 15-day journey felt peaceful from the Karachi departure briefing until we landed home.',
    travelDate: 'Winter Pilgrimage Batch',
    image: '/images/madinah-sunrise.jpg',
    verifiedLabel: 'Verified Umrah Family · Karachi',
  },
  {
    id: 'story-2',
    travelerName: 'Dr. Salman & Ayesha',
    originCity: 'Clifton, Karachi',
    packageBooked: '15 Days Promo Umrah — Saudia Airlines (Funduq Bilal & Burj Muwaddah)',
    category: 'Value Umrah',
    rating: 5,
    quote:
      'Unbeatable value without cutting corners on Saudia flights or clean Madinah stays. Exactly what was promised on their Instagram page.',
    story:
      'We spotted the 15 Days Promo Umrah deal on @exotic_travelntours and messaged on WhatsApp (+92 324 1282633). Within minutes we received the written breakdown of Saudia flight timings, Funduq Bilal in Makkah, and Burj Muwaddah in Madinah. Everything matched our written voucher down to the last detail.',
    travelDate: 'Saudia Promo Departure',
    image: '/images/makkah-kaaba-1.jpg',
    verifiedLabel: 'Verified Instagram Inquiry',
  },
  {
    id: 'story-3',
    travelerName: 'Hamad & Maham R.',
    originCity: 'Bahadurabad, Karachi',
    packageBooked: 'Maldives Overwater Sanctuary Honeymoon (5 Days)',
    category: 'Honeymoon & Romance',
    rating: 5,
    quote:
      'From our private speedboat arrival at sunset to the floating breakfast setup — it genuinely felt like a luxury travel film come to life.',
    story:
      'We wanted a stress-free honeymoon where every visa detail, flight seat request, and resort transfer was locked in advance. Exotic Travels coordinated our full trip from Karachi and stayed responsive on WhatsApp even when we had a last-minute seaplane timing question.',
    travelDate: 'Spring Honeymoon',
    image: '/images/maldives-villas.jpg',
    verifiedLabel: 'Verified Honeymoon Couple',
  },
  {
    id: 'story-4',
    travelerName: 'Bilal Q. & Friends Group (14 Travelers)',
    originCity: 'Gulshan-e-Iqbal, Karachi',
    packageBooked: 'Baku & Azerbaijan 6-Day Group Escape',
    category: 'International Group',
    rating: 5,
    quote:
      'Fourteen friends flying together and zero confusion! Our e-Visas arrived together and the Gabala mountain day was the highlight of our year.',
    story:
      'Managing paperwork for 14 friends can be stressful, but Exotic Travels gave us one checklist, collected everything smoothly, and issued all 14 Azerbaijan e-Visas without a single hiccup. Hotels in Baku were central and our Gabala schedule was super well paced.',
    travelDate: 'Autumn Baku Departure',
    image: '/images/baku-city.jpg',
    verifiedLabel: 'Verified Group Departure',
  },
  {
    id: 'story-5',
    travelerName: 'Farhana & Junaid S.',
    originCity: 'North Nazimabad, Karachi',
    packageBooked: 'Hunza & Skardu 8-Day Northern Expedition',
    category: 'Domestic Northern',
    rating: 5,
    quote:
      'Flying from Karachi to Islamabad and finishing Attabad Lake & Skardu within 8 days was the smartest holiday we have ever taken.',
    story:
      'As Karachi residents, driving two full days each way always scared us away from the North. Exotic Travels arranged clean Karachi–Islamabad flights paired with comfortable local transport and hotels in Hunza and Skardu so we spent our energy enjoying the valleys.',
    travelDate: 'Autumn Blossom Season',
    image: '/images/hunza-attabad.jpg',
    verifiedLabel: 'Verified Karachi Family',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Official Rabi Ul Awwal Umrah Creative',
    location: '@exotic_travelntours Instagram',
    category: 'Instagram Campaigns',
    image: '/images/ig-rabi-awal.jpg',
    caption: 'Verified Instagram poster: Rabi Ul Awwal 15-Day Umrah tiers (Quad Rs. 299k, Triple Rs. 327k, Double Rs. 369k).',
    routeLink: '/packages/umrah',
    tall: true,
  },
  {
    id: 'g-2',
    title: 'Mather Elite & Elaf Quba New Year Umrah',
    location: 'Makkah & Madinah, Saudi Arabia',
    category: 'Sacred Journeys',
    image: '/images/madinah-domes.jpg',
    caption: 'Balanced 7 nights Makkah + 7 nights Madinah New Year Umrah 2027 departure.',
    routeLink: '/packages/umrah',
  },
  {
    id: 'g-3',
    title: 'Maldives Overwater Villa Twilight',
    location: 'Indian Ocean Atoll',
    category: 'Islands & Romance',
    image: '/images/maldives-villas.jpg',
    caption: 'Private sun decks and turquoise house reefs curated for Exotic Travels honeymooners.',
    routeLink: '/packages/honeymoon',
    tall: true,
  },
  {
    id: 'g-4',
    title: 'Saudia Airlines 15-Day Promo Campaign Card',
    location: '@exotic_travelntours Instagram',
    category: 'Instagram Campaigns',
    image: '/images/ig-muharram.jpg',
    caption: 'Verified Instagram Oct–Nov 15-Day Umrah tiers (Sharing Rs. 260k, Quad Rs. 270k, Triple Rs. 285k, Double Rs. 300k).',
    routeLink: '/packages/umrah',
    tall: true,
  },
  {
    id: 'g-5',
    title: 'Cappadocia Dawn Hot Air Balloons',
    location: 'Goreme, Türkiye',
    category: 'Global Escapes',
    image: '/images/cappadocia-balloons.jpg',
    caption: 'Sunrise fairy chimneys featured in our Istanbul & Cappadocia Honeymoon and 8-Day Turkey tours.',
    routeLink: '/packages/international',
  },
  {
    id: 'g-6',
    title: 'Attabad Lake Glacial Turquoise',
    location: 'Hunza, Gilgit-Baltistan',
    category: 'Northern Pakistan',
    image: '/images/hunza-attabad.jpg',
    caption: '8-Day Hunza & Skardu expedition with Karachi flight connections and luxury mountain resorts.',
    routeLink: '/packages/domestic',
  },
  {
    id: 'g-7',
    title: 'Masjid Al-Nabawi Golden Sunrise',
    location: 'Madinah Munawwarah',
    category: 'Sacred Journeys',
    image: '/images/madinah-sunrise.jpg',
    caption: 'Serene morning devotion during our Ramadan, Moharram, and 15-day group departures.',
    routeLink: '/packages/umrah',
  },
  {
    id: 'g-8',
    title: 'Dubai Skyline & Sheikh Zayed Road',
    location: 'Dubai, UAE',
    category: 'Global Escapes',
    image: '/images/dubai-skyline.jpg',
    caption: '5-day Dubai & Abu Dhabi escapes, Red Dune Desert Safaris, and fast UAE tourist visas.',
    routeLink: '/packages/international',
  },
  {
    id: 'g-9',
    title: 'Baku Flame Towers & Caspian Horizon',
    location: 'Baku, Azerbaijan',
    category: 'Global Escapes',
    image: '/images/baku-flame.jpg',
    caption: '6-day Azerbaijan getaways with Gabala mountains, Lake Nohur, and quick e-Visa assistance.',
    routeLink: '/packages/international',
    tall: true,
  },
  {
    id: 'g-10',
    title: 'Saif-ul-Malook Alpine Reflection',
    location: 'Kaghan Valley, Pakistan',
    category: 'Northern Pakistan',
    image: '/images/saif-ul-malook.jpg',
    caption: 'Crystal alpine waters mirrored by snow-capped Malika Parbat.',
    routeLink: '/packages/domestic',
  },
  {
    id: 'g-11',
    title: 'Phi Phi Speedboat Island Hopping',
    location: 'Phuket & Krabi, Thailand',
    category: 'Islands & Romance',
    image: '/images/thailand-phiphi.jpg',
    caption: 'Southeast Asia multi-country highlights across Thailand, Malaysia, and Singapore.',
    routeLink: '/packages/international',
  },
  {
    id: 'g-12',
    title: 'Bosphorus Ferries & Historic Istanbul',
    location: 'Istanbul, Türkiye',
    category: 'Global Escapes',
    image: '/images/istanbul-bosphorus.jpg',
    caption: 'Maiden Tower and Eminonu waterfront along our 7-day and 8-day Türkiye journeys.',
    routeLink: '/packages/international',
  },
];
