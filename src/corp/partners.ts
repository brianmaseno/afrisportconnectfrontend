/** Featured partners / adverts. Logos live in public/partner-logos. Admin-managed campaigns (API /campaigns) take precedence. */
export type PartnerAd = {
  name: string;
  logo: string;
  url: string;
  tag: string;
  blurb: string;
  bg?: string;
};

export const partnerAds: PartnerAd[] = [
  {
    name: 'Taka Kazi Africa',
    logo: '/partner-logos/takakazi.png',
    url: 'https://www.takakaziafrica.org/',
    tag: 'Environment & conservation',
    blurb: 'Clean, conserve, recycle: tree planting, waste management and climate action across Kenya and Africa.',
  },
  {
    name: 'TZEL Café',
    logo: '/partner-logos/tzel-cafe.png',
    url: 'https://www.tzelcafe.com/',
    tag: 'Eat. Sip. Connect.',
    blurb: 'Premium coffee, food and community at Siwaka Plaza, Nairobi.',
    bg: '#2a1b10',
  },
  {
    name: 'Kenya Tourism Board · Magical Kenya',
    logo: '/partner-logos/ktb.png',
    url: 'https://ktb.go.ke/',
    tag: 'Destination Kenya',
    blurb: 'Discover Kenya: the official destination marketing body behind Magical Kenya.',
  },
  {
    name: 'Kenya Wildlife Service · Nairobi National Park',
    logo: '/partner-logos/kws.png',
    url: 'https://kws.go.ke/park/nairobi-national-park/',
    tag: 'Wildlife & conservation',
    blurb: 'The state agency protecting Kenya’s wildlife, including Nairobi National Park, the world’s only wild-safari capital.',
    bg: '#1c3a2a',
  },
  {
    name: 'Kenyatta International Convention Centre',
    logo: '/partner-logos/kicc.png',
    url: 'https://kicc.co.ke/',
    tag: 'Events & conferencing',
    blurb: 'KICC, Nairobi’s landmark venue for conferences, exhibitions and major national events.',
    bg: '#1c1f22',
  },
  {
    name: 'Muthu Sovereign Suites & Spa',
    logo: '/partner-logos/muthu.webp',
    url: 'https://www.muthuhotelsmgm.com/muthu-sovereign-suites-spa/',
    tag: 'Hospitality',
    blurb: 'Contemporary suites and spa in Nairobi for visiting fans, teams and business travellers.',
  },
  {
    name: 'The Panari Hotel Nairobi',
    logo: '/partner-logos/panari.png',
    url: 'https://www.panarihotels.com/hotel-nairobi/',
    tag: 'Hospitality',
    blurb: 'Full-service hotel and conference venue on Mombasa Road, Nairobi.',
    bg: '#08189a',
  },
  {
    name: 'Argyle Grand Hotel · Nairobi Airport',
    logo: '/partner-logos/argyle.png',
    url: 'https://argylehotelkenya.ke/',
    tag: 'Hospitality',
    blurb: 'Comfortable stays minutes from Jomo Kenyatta International Airport.',
  },
  {
    name: 'Magical Kenya',
    logo: '/partner-logos/magical-kenya.png',
    url: 'https://magicalkenya.com/',
    tag: 'Destination Kenya',
    blurb: 'The official Kenya travel guide: safaris, beaches, culture and experiences across Magical Kenya.',
  },
  {
    name: 'National Museums of Kenya',
    logo: '/partner-logos/nmk.png',
    url: 'https://museums.or.ke/',
    tag: 'Culture & heritage',
    blurb: 'Where heritage lives on: museums, sites and collections telling Kenya’s story.',
  },
  {
    name: 'Nairobi Expressway',
    logo: '/partner-logos/expressway.svg',
    url: 'https://nairobiexpressway.ke/',
    tag: 'Mobility & infrastructure',
    blurb: 'Skip the traffic: Nairobi’s modern expressway linking the airport and the city.',
    bg: '#1c1f22',
  },
  {
    name: 'Madaraka Express',
    logo: '/partner-logos/madaraka.png',
    url: 'https://metickets.krc.co.ke/',
    tag: 'Rail travel',
    blurb: 'Book Madaraka Express train journeys between Nairobi and Mombasa online.',
  },
  {
    name: 'Galleria Shopping Mall',
    logo: '/partner-logos/galleria.png',
    url: 'https://galleria.co.ke/',
    tag: 'Retail & lifestyle',
    blurb: 'Shopping, dining and entertainment in one Nairobi destination.',
  },
  {
    name: 'Kenya Airports Parking Services',
    logo: '/partner-logos/kaps.svg',
    url: 'https://www.kaps.co.ke/',
    tag: 'Mobility',
    blurb: 'Parking, access control and revenue management solutions across Kenya’s airports.',
  },
  {
    name: 'Konza Technopolis',
    logo: '/partner-logos/konza.png',
    url: 'https://konza.go.ke/',
    tag: 'Technology & innovation',
    blurb: 'Kenya’s Silicon Savannah: a smart city built for innovation, research and enterprise.',
  },
  {
    name: 'Impala Club',
    logo: '/partner-logos/impala.png',
    url: 'https://www.impalaclub.co.ke/',
    tag: 'Sports & community',
    blurb: 'Your home for sports, relaxation and community in Nairobi.',
  },
];
