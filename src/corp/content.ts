/**
 * Public corporate site content. Source: the "AfriSport Connect Website Content and
 * Implementation Playbook" (newmaterial/). Copy follows the playbook; anything the
 * playbook says needs approval (fees, packages, people, partners, legal text) is
 * shown as "to be confirmed" rather than invented.
 */
import { media } from '../lib/media';

export type Action = { label: string; to: string };
export type Card = { title: string; body: string; to?: string };

export type Block =
  | { t: 'text'; eyebrow?: string; heading?: string; body: string[]; dark?: boolean }
  | { t: 'cards'; eyebrow?: string; heading: string; intro?: string; items: Card[]; cols?: 2 | 3 | 4 }
  | { t: 'list'; eyebrow?: string; heading: string; intro?: string; items: string[] }
  | { t: 'table'; heading: string; intro?: string; head: string[]; rows: string[][]; note?: string }
  | { t: 'faq'; heading: string; items: { q: string; a: string }[] }
  | { t: 'notice'; body: string }
  | { t: 'form'; heading: string; body?: string; form: FormKey }
  | { t: 'news'; heading: string }
  | { t: 'ads'; eyebrow?: string; heading: string; intro?: string }
  | { t: 'cta'; heading: string; body?: string; actions: Action[] };

export type FormKey =
  | 'contact'
  | 'partner'
  | 'sponsor'
  | 'investor'
  | 'media'
  | 'commercial'
  | 'club'
  | 'athlete'
  | 'csr'
  | 'donate'
  | 'newsletter';

export type PageDef = {
  path: string;
  eyebrow: string;
  title: string;
  lede: string;
  image: string;
  actions?: Action[];
  blocks: Block[];
};

/* ------------------------------------------------------------------ */
/* Navigation (playbook §1.3)                                          */
/* ------------------------------------------------------------------ */

export type NavEntry = { label: string; to: string };
export type NavMenu = { label: string; to: string; items: NavEntry[] };

export const corpNav: NavMenu[] = [
  {
    label: 'About Us',
    to: '/about',
    items: [
      { label: 'Who We Are', to: '/about' },
      { label: 'Vision, Mission & Values', to: '/about/vision-mission-values' },
      { label: 'Leadership', to: '/about/leadership' },
      { label: 'Governance', to: '/about/governance' },
      { label: 'Organisational Structure', to: '/about/structure' },
    ],
  },
  {
    label: 'Our Ecosystem',
    to: '/our-ecosystem',
    items: [
      { label: 'Overview', to: '/our-ecosystem' },
      { label: 'Sports', to: '/our-ecosystem/sports' },
      { label: 'Technology', to: '/our-ecosystem/technology' },
      { label: 'Talent', to: '/our-ecosystem/talent' },
      { label: 'Partnerships', to: '/our-ecosystem/partnerships' },
      { label: 'Commerce', to: '/our-ecosystem/commerce' },
      { label: 'Media', to: '/our-ecosystem/media' },
      { label: 'Impact', to: '/our-ecosystem/impact' },
    ],
  },
  {
    label: 'Super App',
    to: '/super-app',
    items: [
      { label: 'Platform Overview', to: '/super-app' },
      { label: 'Features', to: '/super-app/features' },
      { label: 'Fan Passport', to: '/super-app/fan-passport' },
      { label: 'Membership', to: '/super-app/membership' },
      { label: 'Web App', to: '/super-app/web-app' },
      { label: 'Mobile App', to: '/download' },
      { label: 'Pricing', to: '/pricing' },
    ],
  },
  {
    label: 'Sports & Talent',
    to: '/sports-talent',
    items: [
      { label: 'Overview', to: '/sports-talent' },
      { label: 'Athletes', to: '/sports-talent/athletes' },
      { label: 'Clubs & Teams', to: '/sports-talent/clubs' },
      { label: 'Academies', to: '/sports-talent/academies' },
      { label: 'Events', to: '/events' },
      { label: 'Opportunities', to: '/sports-talent/opportunities' },
      { label: 'Learning', to: '/sports-talent/learning' },
    ],
  },
  {
    label: 'Partnerships',
    to: '/partnerships',
    items: [
      { label: 'Partner With Us', to: '/partnerships' },
      { label: 'Sponsors', to: '/partnerships/sponsors' },
      { label: 'Partner Directory', to: '/partners' },
      { label: 'Sponsorship Packages', to: '/partnerships/packages' },
      { label: 'Partner Application', to: '/partnerships/apply' },
      { label: 'Business Directory', to: '/directory' },
    ],
  },
  {
    label: 'Commercial',
    to: '/commercial',
    items: [
      { label: 'Overview', to: '/commercial' },
      { label: 'Advertising', to: '/commercial/advertising' },
      { label: 'Marketplace', to: '/commercial/marketplace' },
      { label: 'Merchandise', to: '/commercial/merchandise' },
      { label: 'Ticketing', to: '/commercial/ticketing' },
      { label: 'Promotions', to: '/commercial/promotions' },
      { label: 'Business Services', to: '/commercial/business-services' },
    ],
  },
  {
    label: 'Media & News',
    to: '/media',
    items: [
      { label: 'Media Centre', to: '/media' },
      { label: 'News', to: '/media/news' },
      { label: 'Stories', to: '/stories' },
      { label: 'Podcasts', to: '/media/podcasts' },
      { label: 'Videos', to: '/media/videos' },
      { label: 'Publications', to: '/media/publications' },
      { label: 'Press Centre', to: '/media/press' },
    ],
  },
  {
    label: 'Impact & CSR',
    to: '/impact-csr',
    items: [
      { label: 'Our Impact', to: '/impact-csr' },
      { label: 'Programmes', to: '/impact-csr/programmes' },
      { label: 'CSR Partnerships', to: '/impact-csr/csr-partnerships' },
      { label: 'Donate', to: '/impact-csr/donate' },
      { label: 'Impact Reports', to: '/impact-csr/reports' },
      { label: 'Impact & ESG Framework', to: '/impact' },
    ],
  },
  {
    label: 'Investors',
    to: '/investors',
    items: [
      { label: 'Investment Overview', to: '/investors' },
      { label: 'Strategic Projects', to: '/investors/projects' },
      { label: 'Investor Enquiries', to: '/investors/enquiry' },
      { label: 'Investment Framework', to: '/investment' },
    ],
  },
  {
    label: 'Contact',
    to: '/contact',
    items: [
      { label: 'Contact Us', to: '/contact' },
      { label: 'Support', to: '/contact/support' },
      { label: 'FAQs', to: '/contact/faqs' },
      { label: 'Legal & Policies', to: '/legal-centre' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms & Conditions', to: '/terms' },
      { label: 'Cookie Policy', to: '/legal-centre/cookie-policy' },
      { label: 'Accessibility', to: '/legal-centre/accessibility-statement' },
    ],
  },
];

/** Desktop header: seven dropdowns (playbook's ten menus grouped) so the bar stays uncluttered. */
export const navMenus: { label: string; groups: string[] }[] = [
  { label: 'About Us', groups: ['About Us'] },
  { label: 'Ecosystem', groups: ['Our Ecosystem', 'Sports & Talent'] },
  { label: 'Super App', groups: ['Super App'] },
  { label: 'Partners & Business', groups: ['Partnerships', 'Commercial'] },
  { label: 'Media & Impact', groups: ['Media & News', 'Impact & CSR'] },
  { label: 'Investors', groups: ['Investors'] },
  { label: 'Contact', groups: ['Contact'] },
];

/** Social links are published only once verified (playbook §13.1). Add them here. */
export const socialLinks: { label: string; href: string }[] = [];

/** Legal & policy centre (playbook §13.4). Text is published only after counsel approves it. */
export const legalDocs: { slug: string; title: string; live?: string }[] = [
  { slug: 'privacy-policy', title: 'Privacy Policy', live: '/privacy' },
  { slug: 'website-terms', title: 'Website Terms and Conditions', live: '/terms' },
  { slug: 'cookie-policy', title: 'Cookie Policy' },
  { slug: 'membership-terms', title: 'Membership Terms' },
  { slug: 'fan-passport-terms', title: 'Fan Passport Terms' },
  { slug: 'marketplace-terms', title: 'Marketplace Terms' },
  { slug: 'vendor-terms', title: 'Vendor Terms' },
  { slug: 'refund-cancellation-policy', title: 'Refund and Cancellation Policy' },
  { slug: 'sponsorship-terms', title: 'Sponsorship Terms' },
  { slug: 'advertising-policy', title: 'Advertising Policy' },
  { slug: 'donations-policy', title: 'Donations Policy' },
  { slug: 'safeguarding-child-protection', title: 'Safeguarding and Child Protection Policy' },
  { slug: 'data-protection-policy', title: 'Data Protection Policy' },
  { slug: 'accessibility-statement', title: 'Accessibility Statement' },
  { slug: 'intellectual-property-policy', title: 'Intellectual Property Policy' },
  { slug: 'community-guidelines', title: 'Community Guidelines' },
  { slug: 'responsible-ai-policy', title: 'Responsible AI Policy' },
  { slug: 'complaints-disputes', title: 'Complaints and Dispute Resolution Policy' },
];

/* ------------------------------------------------------------------ */
/* Shared snippets                                                     */
/* ------------------------------------------------------------------ */

const POSITIONING =
  'AfriSport Connect Limited is a sports innovation and empowerment enterprise leveraging technology, strategic partnerships and entrepreneurship to connect people, sports institutions, businesses, opportunities and investment. Through an integrated digital ecosystem and impact-driven initiatives, AfriSport Connect seeks to unlock the potential of African sports and contribute to inclusive, commercially sustainable and globally connected sporting development.';

export const pillars: Card[] = [
  { title: 'Sports & Football', body: 'Connecting clubs, athletes, competitions, fans and sporting institutions.', to: '/our-ecosystem/sports' },
  { title: 'Sports Technology', body: 'Applying digital platforms, data and innovation to improve the sports experience.', to: '/our-ecosystem/technology' },
  { title: 'Talent & Empowerment', body: 'Supporting talent visibility, development and pathways for youth and women.', to: '/our-ecosystem/talent' },
  { title: 'Partnerships & Investment', body: 'Connecting corporates, sponsors, investors and institutions to shared opportunities.', to: '/our-ecosystem/partnerships' },
  { title: 'Sports Commerce', body: 'Enabling sports products, services, merchandise and commercial participation.', to: '/our-ecosystem/commerce' },
  { title: 'Media & Entertainment', body: 'Sharing sports stories through news, video, podcasts and digital content.', to: '/our-ecosystem/media' },
  { title: 'Social Impact', body: 'Using sport and partnerships to support communities and inclusive development.', to: '/our-ecosystem/impact' },
  { title: 'Sustainability', body: 'Encouraging responsible, inclusive and environmentally conscious sports development.', to: '/impact-csr' },
];

export const homeCopy = {
  intro: [
    'AfriSport Connect Limited is a sports innovation and empowerment enterprise leveraging technology, partnerships, entrepreneurship and digital solutions to connect and transform the African and global sports ecosystem.',
    'We believe sport is more than competition. It is a powerful engine for economic opportunity, social inclusion, talent development, cultural exchange, innovation and sustainable development.',
    'Through our integrated digital ecosystem, strategic partnerships and impact-driven initiatives, we are building connections between athletes, clubs, fans, businesses, sponsors, investors, institutions and communities.',
    'Our ambition is to make African sports more visible, accessible, connected, commercially viable and globally competitive.',
  ],
  superApp:
    'Discover a smarter, more connected way to experience sports. The AfriSport Connect Super App brings together football, clubs, fans, athletes, sports businesses, opportunities, memberships, events, learning and community engagement through one integrated digital ecosystem.',
  superApp2:
    'Whether you are a supporter following your favourite team, an athlete pursuing opportunities, a club building its community, or a business seeking to connect with the sports industry, AfriSport Connect provides a digital gateway to participate, connect and grow.',
};

const vals: Card[] = [
  { title: 'Innovation', body: 'We embrace technology, creativity and new approaches to solving challenges in sport.' },
  { title: 'Integrity', body: 'We seek to act ethically, responsibly and transparently.' },
  { title: 'Inclusion', body: 'We work towards meaningful participation and opportunity for all.' },
  { title: 'Excellence', body: 'We pursue high professional standards in our work and relationships.' },
  { title: 'Collaboration', body: 'We build partnerships that combine strengths and create shared value.' },
  { title: 'Empowerment', body: 'We support people and institutions to develop their capabilities.' },
  { title: 'Sustainability', body: 'We seek to create enduring social, economic and environmental value.' },
  { title: 'Accountability', body: 'We value responsible stewardship, evidence and measurable progress.' },
];

const contactCta: Block = {
  t: 'cta',
  heading: 'Let’s connect.',
  body: 'Select the most relevant category so your message reaches the right team.',
  actions: [{ label: 'Contact Our Team', to: '/contact' }],
};

/* ------------------------------------------------------------------ */
/* Pages                                                               */
/* ------------------------------------------------------------------ */

export const corpPages: PageDef[] = [
  /* ---------------- About (§3, §12) ---------------- */
  {
    path: '/about',
    eyebrow: 'About Us',
    title: 'Who we are',
    lede: 'An African-originated sports innovation and empowerment enterprise.',
    image: media.stadiumWide,
    actions: [{ label: 'Our ecosystem', to: '/our-ecosystem' }, { label: 'Leadership', to: '/about/leadership' }],
    blocks: [
      {
        t: 'text',
        heading: 'Who we are',
        body: [
          'AfriSport Connect Limited is an African-originated sports innovation and empowerment enterprise committed to transforming the sports industry through technology, entrepreneurship, strategic partnerships and inclusive development.',
          'We operate at the intersection of sports, digital innovation, business, social impact and sustainable development, building solutions that connect stakeholders and unlock opportunities across Africa and beyond.',
          POSITIONING,
        ],
      },
      {
        t: 'text',
        eyebrow: 'Our approach',
        heading: 'Collaboration, responsible innovation, sound governance.',
        body: [
          'We bring stakeholders together, identify shared priorities, develop practical solutions and use technology and partnerships to widen access to opportunity. Our work is guided by collaboration, responsible innovation, sound governance and a commitment to learning and improvement.',
        ],
      },
      {
        t: 'list',
        eyebrow: 'Strategic objectives',
        heading: 'What we are working towards',
        items: [
          'Develop an integrated African sports digital ecosystem.',
          'Increase visibility and market access for athletes, clubs and sports organizations.',
          'Advance sports innovation and digital transformation.',
          'Promote youth and women empowerment through sports.',
          'Facilitate strategic partnerships, investment and commercial participation.',
          'Develop sustainable revenue models across the sports ecosystem.',
          'Strengthen grassroots and institutional sports development.',
          'Promote sports-related education, mentorship and entrepreneurship.',
          'Advance environmental and social sustainability.',
          'Build a globally connected African sports brand.',
        ],
      },
    ],
  },
  {
    path: '/about/vision-mission-values',
    eyebrow: 'About Us',
    title: 'Vision, mission & values',
    lede: 'Why we exist, what we do, and how we act.',
    image: media.pitchAerial,
    blocks: [
      {
        t: 'text',
        eyebrow: 'Vision',
        heading: 'Where we are headed',
        body: [
          'To become a leading African-originated global sports innovation and digital ecosystem enterprise, connecting people, opportunities, technology and investment to transform the future of sports.',
        ],
      },
      {
        t: 'text',
        eyebrow: 'Mission',
        heading: 'What we do',
        body: [
          'To leverage sports, technology, strategic partnerships and entrepreneurship to discover and develop talent, strengthen sports institutions, unlock commercial opportunities, empower communities and advance inclusive and sustainable development.',
        ],
      },
      { t: 'cards', eyebrow: 'Core values', heading: 'How we act', items: vals, cols: 4 },
    ],
  },
  {
    path: '/about/leadership',
    eyebrow: 'About Us',
    title: 'Leadership guided by purpose. Delivery driven by excellence.',
    lede: 'AfriSport Connect’s leadership and management team is responsible for guiding strategic direction, operational performance, partnerships, innovation and impact.',
    image: media.governanceMeeting,
    blocks: [
      {
        t: 'text',
        heading: 'Founder & Chief Executive Officer',
        body: [
          'Lyndah Libese is the Founder & Chief Executive Officer (CEO) of AfriSport Connect, leading the development of Africa’s integrated digital sports ecosystem that connects fans, athletes, clubs, businesses, investors and communities through technology, innovation and opportunity.',
        ],
      },
      {
        t: 'notice',
        body: 'Further Board and executive profiles, photographs and biographies are published only after written approval from each person. This page will be updated as appointments are confirmed.',
      },
      contactCta,
    ],
  },
  {
    path: '/about/governance',
    eyebrow: 'About Us',
    title: 'Governance',
    lede: 'Responsible leadership, clear accountability and ethical conduct.',
    image: media.governanceMeeting,
    blocks: [
      {
        t: 'text',
        heading: 'How we govern',
        body: [
          'We seek to build the organisation on responsible leadership, clear accountability, ethical conduct, sound management and transparent relationships. Approved governance documents and policies will be made available through this section.',
        ],
      },
      {
        t: 'cards',
        heading: 'Related policies',
        items: [
          { title: 'Legal & policy centre', body: 'Privacy, terms, safeguarding, data protection and more.', to: '/legal-centre' },
          { title: 'Governance framework', body: 'Board, committees and programme governance for the platform.', to: '/governance' },
          { title: 'Trust & security', body: 'How identity and data are protected.', to: '/trust' },
        ],
        cols: 3,
      },
    ],
  },
  {
    path: '/about/structure',
    eyebrow: 'About Us',
    title: 'Organisational structure',
    lede: 'The functions that deliver the AfriSport Connect strategy.',
    image: media.deliveryTeam,
    blocks: [
      {
        t: 'text',
        heading: 'From Board to delivery',
        body: ['The Board of Directors oversees the Chief Executive Officer (CEO) and the Chief Operating Officer (COO), who lead the following functions.'],
      },
      {
        t: 'cards',
        heading: 'Functions',
        items: [
          { title: 'Technology & Digital Innovation', body: 'Platform, data and digital products.' },
          { title: 'Sports Development & Operations', body: 'Clubs, athletes, academies, events and competitions.' },
          { title: 'Business Development & Commercial', body: 'Advertising, marketplace and commercial services.' },
          { title: 'Finance, Administration & Legal', body: 'Financial stewardship, administration and compliance.' },
          { title: 'Partnerships & Resource Mobilisation', body: 'Sponsors, partners and funding relationships.' },
          { title: 'Marketing, Communications & Media', body: 'Brand, content, news and storytelling.' },
          { title: 'Social Impact, CSR & Sustainability', body: 'Programmes, CSR partnerships and reporting.' },
          { title: 'Strategy, Research & Performance', body: 'Planning, evidence and performance tracking.' },
        ],
        cols: 4,
      },
      { t: 'notice', body: 'Positions are listed as functions only. Named appointments and profile cards are added once confirmed.' },
    ],
  },

  /* ---------------- Ecosystem (§4) ---------------- */
  {
    path: '/our-ecosystem',
    eyebrow: 'Our Ecosystem',
    title: 'One ecosystem. Many ways to take part.',
    lede: 'AfriSport Connect brings together complementary activities across sports, technology, talent development, partnerships, commerce, media and impact.',
    image: media.nightMatch,
    actions: [{ label: 'Discover the Super App', to: '/super-app' }],
    blocks: [
      {
        t: 'text',
        heading: 'Ecosystem overview',
        body: ['The ecosystem is designed to help stakeholders discover one another, access relevant services and participate in opportunities that strengthen the sports industry.'],
      },
      { t: 'cards', heading: 'Our pillars', items: pillars, cols: 4 },
    ],
  },
  ...(
    [
      ['sports', 'Sports & football', 'We support a connected sports environment where clubs, athletes, fans, competitions and institutions can improve visibility, engagement and access to opportunities through digital tools and partnerships.', media.matchAction, '/sports-talent', 'Explore sports & talent'],
      ['technology', 'Sports technology', 'We use digital innovation to improve how sports information, communities, opportunities and services are discovered and accessed. Our technology ambition includes integrated web and mobile experiences, digital identity, data-informed services and responsible AI-enabled capabilities.', media.technologyCode, '/super-app', 'See the Super App'],
      ['talent', 'Talent & empowerment', 'We seek to support talent visibility and development, with particular attention to youth, women and girls, grassroots participation and pathways into education, leadership and sports-related enterprise.', media.womenFootball, '/sports-talent/athletes', 'For athletes'],
      ['partnerships', 'Partnerships & investment', 'We engage corporates, public institutions, federations, development organisations, investors, media, technology providers and community organisations to develop initiatives with shared objectives and clear responsibilities.', media.handshakePartner, '/partnerships', 'Partner with us'],
      ['commerce', 'Sports commerce', 'We aim to support commercial activity across the sports ecosystem through appropriate digital marketplaces, merchandise, advertising, events, services and business partnerships.', media.commerceMerch, '/commercial', 'Explore commercial'],
      ['media', 'Media & storytelling', 'We use news, interviews, podcasts, video and digital storytelling to increase the visibility of sports people, organisations, ideas and opportunities.', media.fansCelebrate, '/media', 'Visit the Media Centre'],
      ['impact', 'Social impact & sustainability', 'We seek to use sports and technology as platforms for inclusive development, community participation, education, economic opportunity and environmental responsibility.', media.grassrootsHuddle, '/impact-csr', 'Explore our impact'],
    ] as const
  ).map(
    ([slug, title, body, image, to, label]): PageDef => ({
      path: `/our-ecosystem/${slug}`,
      eyebrow: 'Our Ecosystem',
      title,
      lede: body.split('. ')[0] + '.',
      image,
      blocks: [
        { t: 'text', heading: title, body: [body] },
        { t: 'cta', heading: 'Keep exploring', actions: [{ label, to }, { label: 'All pillars', to: '/our-ecosystem' }] },
      ],
    }),
  ),

  /* ---------------- Super App (§5) ---------------- */
  {
    path: '/super-app',
    eyebrow: 'Super App',
    title: 'Africa’s sports Super App & digital ecosystem.',
    lede: 'One platform. Multiple possibilities. Endless opportunities.',
    image: media.phoneApp,
    actions: [{ label: 'Register for Fan Passport', to: '/signup' }, { label: 'Features', to: '/super-app/features' }],
    blocks: [
      {
        t: 'text',
        heading: 'AfriSport Connect',
        body: [
          'AfriSport Connect is an integrated digital sports ecosystem designed to bring together fans, athletes, clubs, teams, academies, federations, businesses, sponsors, institutions and communities.',
          'From following matches and discovering talent to building communities, accessing opportunities, participating in sports commerce and supporting meaningful impact, AfriSport Connect connects the sports experience through one digital environment.',
        ],
      },
      {
        t: 'cta',
        heading: 'Take AfriSport Connect with you.',
        body: 'Access the digital ecosystem through the web experience or the official mobile application.',
        actions: [
          { label: 'Open Web App', to: '/super-app/web-app' },
          { label: 'Get the mobile app', to: '/download' },
        ],
      },
    ],
  },
  {
    path: '/super-app/features',
    eyebrow: 'Super App',
    title: 'Core modules',
    lede: 'Everything the sports community needs, in one place.',
    image: media.matchAction,
    blocks: [
      {
        t: 'cards',
        heading: 'What you can do',
        items: [
          { title: 'Fan Passport', body: 'A digital supporter identity and participation profile for engaging with the ecosystem.', to: '/super-app/fan-passport' },
          { title: 'Match Centre', body: 'A place to follow fixtures, results, standings and available match information.' },
          { title: 'Clubs & Teams', body: 'Discover clubs, explore their profiles and connect with their communities.', to: '/sports-talent/clubs' },
          { title: 'Athlete Profiles', body: 'Showcase sporting profiles, achievements and relevant development opportunities.', to: '/sports-talent/athletes' },
          { title: 'Chapters & Communities', body: 'Connect with local and international sports communities.' },
          { title: 'Events & Tournaments', body: 'Discover events, access information and register where registration is open.', to: '/events' },
          { title: 'Membership', body: 'Explore available membership categories, benefits and account services.', to: '/super-app/membership' },
          { title: 'Rewards & Recognition', body: 'Access approved rewards, badges, milestones and member benefits.' },
          { title: 'Learning & Development', body: 'Discover training, mentorship, educational content and development resources.', to: '/sports-talent/learning' },
          { title: 'Marketplace', body: 'Explore approved sports products, services and merchandise.', to: '/commercial/marketplace' },
          { title: 'Opportunities', body: 'Find relevant scholarships, development programmes and approved opportunities.', to: '/sports-talent/opportunities' },
          { title: 'Sports Media', body: 'Access news, interviews, podcasts, videos and sports stories.', to: '/media' },
          { title: 'Partner Ecosystem', body: 'Discover partner organisations, offers and approved campaigns.', to: '/partnerships' },
          { title: 'Impact', body: 'Learn about programmes and ways to support approved initiatives.', to: '/impact-csr' },
        ],
        cols: 3,
      },
    ],
  },
  {
    path: '/super-app/fan-passport',
    eyebrow: 'Super App',
    title: 'Your digital identity in the sports ecosystem.',
    lede: 'The Fan Passport connects supporters with clubs, activities and member services.',
    image: media.ticketQr,
    actions: [{ label: 'Register for Fan Passport', to: '/signup' }],
    blocks: [
      {
        t: 'text',
        heading: 'Fan Passport',
        body: [
          'The AfriSport Connect Fan Passport is designed to provide supporters with a digital identity through which they can connect with clubs, participate in selected activities, access membership services and engage with the wider sports ecosystem.',
        ],
      },
      {
        t: 'list',
        heading: 'What it includes',
        items: [
          'Secure registration',
          'Verified email or mobile contact',
          'Profile',
          'Unique membership reference',
          'Digital card and QR code',
          'Favourite clubs',
          'Membership status',
          'Events attended',
          'Approved rewards and member benefits',
          'Account and privacy settings',
        ],
      },
      {
        t: 'cta',
        heading: 'Ready to join?',
        actions: [{ label: 'Register for Fan Passport', to: '/signup' }, { label: 'Sign in', to: '/login' }],
      },
    ],
  },
  {
    path: '/super-app/membership',
    eyebrow: 'Super App',
    title: 'Find your place in the AfriSport Connect community.',
    lede: 'Different ways for different stakeholders to take part and benefit.',
    image: media.membershipTeam,
    actions: [{ label: 'See current plans', to: '/pricing' }],
    blocks: [
      {
        t: 'table',
        heading: 'Proposed membership categories',
        intro: 'Available categories, fees, benefits and eligibility will be displayed transparently and updated by the organisation.',
        head: ['Membership', 'Intended audience'],
        rows: [
          ['Free Fan', 'Supporters and general sports enthusiasts'],
          ['Connect Member', 'Active fans and community participants'],
          ['Premium Member', 'Members seeking additional approved benefits'],
          ['Club Member', 'Clubs and their supporter communities'],
          ['Athlete Member', 'Athletes and sporting talent'],
          ['Business Member', 'Sports businesses and service providers'],
          ['Institutional Member', 'Federations, institutions and organisations'],
          ['Corporate Partner', 'Approved corporate partners'],
        ],
        note: 'Fees and benefits are published only after approval. The platform supports different access permissions and appropriate safeguarding for younger users.',
      },
    ],
  },
  {
    path: '/super-app/web-app',
    eyebrow: 'Super App',
    title: 'Open the web app.',
    lede: 'Use AfriSport Connect from any browser.',
    image: media.phoneApp,
    actions: [{ label: 'Open Web App', to: '/app' }, { label: 'Create an account', to: '/signup' }],
    blocks: [
      {
        t: 'cta',
        heading: 'Take AfriSport Connect with you.',
        body: 'Sign in to continue, or register for a Fan Passport to get started.',
        actions: [{ label: 'Open Web App', to: '/app' }, { label: 'Get the mobile app', to: '/download' }],
      },
    ],
  },

  /* ---------------- Sports & Talent (§6) ---------------- */
  {
    path: '/sports-talent',
    eyebrow: 'Sports & Talent',
    title: 'Connecting the people and organisations that make sport possible.',
    lede: 'Athletes, clubs, teams, academies, fans, competitions and sports institutions in one connected environment.',
    image: media.streetFootball,
    blocks: [
      {
        t: 'text',
        body: ['AfriSport Connect aims to improve discovery, visibility, engagement and access to opportunities through digital services and collaboration.'],
      },
      {
        t: 'cards',
        heading: 'Explore',
        items: [
          { title: 'Athletes', body: 'Make your sporting journey visible.', to: '/sports-talent/athletes' },
          { title: 'Clubs & Teams', body: 'Give your club a stronger digital presence.', to: '/sports-talent/clubs' },
          { title: 'Academies', body: 'Developing talent. Strengthening pathways.', to: '/sports-talent/academies' },
          { title: 'Events', body: 'Discover. Participate. Connect.', to: '/events' },
          { title: 'Opportunities', body: 'Discover the next opportunity.', to: '/sports-talent/opportunities' },
          { title: 'Learning', body: 'Training, mentorship and development resources.', to: '/sports-talent/learning' },
        ],
        cols: 3,
      },
    ],
  },
  {
    path: '/sports-talent/athletes',
    eyebrow: 'Sports & Talent',
    title: 'Make your sporting journey visible.',
    lede: 'Athletes are central to the future of sport.',
    image: media.youthFootball,
    actions: [{ label: 'Create an athlete profile', to: '/signup' }, { label: 'Explore opportunities', to: '/sports-talent/opportunities' }],
    blocks: [
      {
        t: 'text',
        body: ['The AfriSport Connect ecosystem is designed to support athlete visibility through digital profiles, sporting stories, development resources and access to relevant opportunities.'],
      },
      { t: 'form', heading: 'Athlete enquiry', body: 'Tell us about your sport and what you are looking for.', form: 'athlete' },
    ],
  },
  {
    path: '/sports-talent/clubs',
    eyebrow: 'Sports & Talent',
    title: 'Give your club a stronger digital presence.',
    lede: 'A digital gateway for clubs and teams.',
    image: media.membershipTeam,
    actions: [{ label: 'Explore clubs', to: '/app/clubs' }],
    blocks: [
      {
        t: 'text',
        body: ['AfriSport Connect provides a digital gateway for clubs and teams to present their identity, share updates, connect with supporters and explore opportunities for growth, partnerships and participation.'],
      },
      { t: 'form', heading: 'Register a club', body: 'Share your club’s details and our team will follow up.', form: 'club' },
    ],
  },
  {
    path: '/sports-talent/academies',
    eyebrow: 'Sports & Talent',
    title: 'Developing talent. Strengthening pathways.',
    lede: 'We welcome engagement with academies, coaches and training institutions.',
    image: media.grassrootsHuddle,
    blocks: [
      {
        t: 'text',
        body: ['We welcome engagement with academies, coaches, training institutions and development organisations seeking to strengthen athlete development, learning, mentorship and responsible pathways into sport.'],
      },
      { t: 'form', heading: 'Talk to us', form: 'club' },
    ],
  },
  {
    path: '/sports-talent/opportunities',
    eyebrow: 'Sports & Talent',
    title: 'Discover the next opportunity.',
    lede: 'Sports, education, training, mentorship, volunteering, entrepreneurship and community participation.',
    image: media.bootsBall,
    actions: [{ label: 'Browse opportunities', to: '/app/opportunities' }],
    blocks: [
      {
        t: 'text',
        body: ['Explore relevant opportunities across sports, education, training, mentorship, volunteering, entrepreneurship and community participation. Each listing states its provider, eligibility, location, deadline and application process.'],
      },
      {
        t: 'cta',
        heading: 'Your talent. Your opportunity. Your future.',
        actions: [{ label: 'Sign in to browse', to: '/app/opportunities' }, { label: 'Create an account', to: '/signup' }],
      },
    ],
  },
  {
    path: '/sports-talent/learning',
    eyebrow: 'Sports & Talent',
    title: 'Learning & development.',
    lede: 'Training, mentorship, educational content and development resources.',
    image: media.learningClassroom,
    actions: [{ label: 'Open learning', to: '/app/learn' }],
    blocks: [
      {
        t: 'text',
        body: ['Discover training, mentorship, educational content and development resources through the AfriSport Connect Super App, with pathways into education, leadership and sports-related enterprise.'],
      },
    ],
  },

  /* ---------------- Partnerships (§7) ---------------- */
  {
    path: '/partnerships',
    eyebrow: 'Partnerships',
    title: 'Building powerful partnerships. Creating shared value.',
    lede: 'Meaningful partnerships are fundamental to unlocking the potential of African sports.',
    image: media.handshakePartner,
    actions: [{ label: 'Become a partner', to: '/partnerships/apply' }, { label: 'Discuss a partnership', to: '/contact' }],
    blocks: [
      {
        t: 'text',
        body: [
          'We collaborate with corporates, government institutions, sports federations, international organisations, development partners, investors, media organisations, technology companies and community organisations to create innovative solutions and sustainable opportunities.',
          'Our partnership approach is built on shared objectives, measurable value, innovation, inclusion and long-term impact.',
        ],
      },
      {
        t: 'list',
        heading: 'Partnership categories',
        items: [
          'Strategic Partners',
          'Corporate Partners',
          'Official Sponsors',
          'Technology Partners',
          'Media Partners',
          'Institutional Partners',
          'Development Partners',
          'Government and Public-Sector Partners',
          'Education and Research Partners',
          'Community Partners',
        ],
      },
    ],
  },
  {
    path: '/partnerships/sponsors',
    eyebrow: 'Partnerships',
    title: 'Sponsor activation.',
    lede: 'Every activation is linked to a written agreement and approved deliverables.',
    image: media.stadiumWide,
    actions: [{ label: 'Explore sponsorship', to: '/partnerships/packages' }],
    blocks: [
      {
        t: 'text',
        body: ['Sponsor services may include approved website placements, campaign pages, sponsored content, event visibility, digital promotions, partner offers, podcast or video sponsorship and agreed performance reports.'],
      },
      { t: 'form', heading: 'Sponsorship enquiry', form: 'sponsor' },
    ],
  },
  {
    path: '/partnerships/packages',
    eyebrow: 'Partnerships',
    title: 'Put your brand at the heart of sport.',
    lede: 'Packages are tailored to campaign objectives, audiences, geography and agreed deliverables.',
    image: media.stadiumTunnel,
    actions: [{ label: 'Explore sponsorship', to: '/partnerships/apply' }],
    blocks: [
      {
        t: 'text',
        body: ['AfriSport Connect offers opportunities for organisations to associate their brands with sports innovation, digital engagement, talent development, events and impact initiatives.'],
      },
      {
        t: 'table',
        heading: 'Proposed tiers',
        head: ['Tier', 'Indicative positioning'],
        rows: [
          ['Title / Presenting Partner', 'Highest-level association with an approved flagship platform, event or programme, subject to negotiated rights.'],
          ['Platinum Partner', 'Premium visibility and substantial programme or campaign participation.'],
          ['Gold Partner', 'Strong brand visibility and selected activation opportunities.'],
          ['Silver Partner', 'Targeted digital and programme recognition.'],
          ['Bronze / Supporting Partner', 'Recognition and participation in agreed activities.'],
          ['Community / Development Partner', 'Support for grassroots, social-impact and development programmes.'],
        ],
        note: 'Prices and benefits are subject to management approval and individual agreements. No fixed prices, naming rights, exclusivity, audience reach or media exposure is offered unless formally approved.',
      },
    ],
  },
  {
    path: '/partnerships/apply',
    eyebrow: 'Partnerships',
    title: 'Let’s explore what we can achieve together.',
    lede: 'Tell us about your organisation and the partnership you have in mind.',
    image: media.handshakePartner,
    blocks: [{ t: 'form', heading: 'Partner application', body: 'Our team will review your enquiry and contact you through the details provided.', form: 'partner' }],
  },

  /* ---------------- Commercial (§8) ---------------- */
  {
    path: '/commercial',
    eyebrow: 'Commercial',
    title: 'Unlocking the business of sport.',
    lede: 'Commercial opportunities connecting sports audiences, organisations, brands and service providers.',
    image: media.commerceMerch,
    actions: [{ label: 'Contact the commercial team', to: '/commercial/enquiry' }],
    blocks: [
      {
        t: 'text',
        body: ['Through digital visibility, partnerships, advertising, events and marketplace capabilities, we aim to support a more connected and sustainable sports economy.'],
      },
      {
        t: 'cards',
        heading: 'Explore',
        items: [
          { title: 'Advertising', body: 'Reach the sports community.', to: '/commercial/advertising' },
          { title: 'Marketplace', body: 'Products and services for the sports community.', to: '/commercial/marketplace' },
          { title: 'Merchandise', body: 'Approved club and partner merchandise.', to: '/commercial/merchandise' },
          { title: 'Ticketing', body: 'Event tickets where available.', to: '/commercial/ticketing' },
          { title: 'Promotions', body: 'Selected offers and promo codes.', to: '/commercial/promotions' },
          { title: 'Business Services', body: 'Vendor registration and business opportunities.', to: '/commercial/business-services' },
        ],
        cols: 3,
      },
    ],
  },
  {
    path: '/commercial/advertising',
    eyebrow: 'Commercial',
    title: 'Reach the sports community.',
    lede: 'Advertising and promotional opportunities across approved digital channels.',
    image: media.stadiumWide,
    actions: [{ label: 'Enquire about advertising', to: '/commercial/enquiry' }],
    blocks: [
      {
        t: 'text',
        body: ['Campaigns can be designed around agreed objectives, placements, audiences and reporting requirements.'],
      },
      {
        t: 'list',
        heading: 'Potential inventory',
        items: [
          'Homepage banners',
          'Sponsored articles',
          'Featured partner profiles',
          'Sponsored videos',
          'Podcast placements',
          'Newsletter sponsorship',
          'Event campaigns',
          'Marketplace placements',
        ],
      },
      {
        t: 'ads',
        eyebrow: 'Our partners advertise here',
        heading: 'See how campaigns look across AfriSport Connect.',
        intro: 'These organisations already advertise with us. Each format below is available to your brand.',
      },
      { t: 'notice', body: 'Availability and performance reporting are confirmed for each campaign.' },
      { t: 'form', heading: 'Request the media kit', form: 'commercial' },
    ],
  },
  {
    path: '/commercial/marketplace',
    eyebrow: 'Commercial',
    title: 'Discover products and services for the sports community.',
    lede: 'Approved sports products, merchandise, services and business offerings in one place.',
    image: media.commerceMerch,
    actions: [{ label: 'Open the shop', to: '/app/shop' }],
    blocks: [
      {
        t: 'list',
        heading: 'Potential categories',
        items: [
          'Club merchandise',
          'Sports apparel',
          'Equipment',
          'Training products',
          'Event tickets',
          'Learning services',
          'Digital products',
          'Approved sports business services',
        ],
      },
    ],
  },
  {
    path: '/commercial/merchandise',
    eyebrow: 'Commercial',
    title: 'Merchandise.',
    lede: 'Club and partner merchandise through the AfriSport Connect marketplace.',
    image: media.commerceMerch,
    actions: [{ label: 'Open the shop', to: '/app/shop' }],
    blocks: [{ t: 'text', body: ['Merchandise is listed through the marketplace once approved. Vendors can register through the commercial team.'] }, { t: 'form', heading: 'Vendor enquiry', form: 'commercial' }],
  },
  {
    path: '/commercial/ticketing',
    eyebrow: 'Commercial',
    title: 'Ticketing.',
    lede: 'Event information and tickets where available.',
    image: media.ticketQr,
    actions: [{ label: 'See events', to: '/events' }],
    blocks: [{ t: 'text', body: ['Event pages provide schedules, venues, registration details and participation requirements where available. Ticketing for events is enabled event by event.'] }],
  },
  {
    path: '/commercial/promotions',
    eyebrow: 'Commercial',
    title: 'Promotions and promo codes.',
    lede: 'Selected offers from AfriSport Connect and approved partners.',
    image: media.fansCelebrate,
    blocks: [{ t: 'text', body: ['Each offer displays its terms, eligibility, validity period and redemption instructions.'] }, { t: 'notice', body: 'No promotions are live right now. Check back soon.' }],
  },
  {
    path: '/commercial/business-services',
    eyebrow: 'Commercial',
    title: 'Have a sports business idea or service to offer?',
    lede: 'Advertising, vendor registration, marketplace participation, event services, merchandise and partnerships.',
    image: media.handshakePartner,
    blocks: [{ t: 'form', heading: 'Contact the commercial team', form: 'commercial' }],
  },
  {
    path: '/commercial/enquiry',
    eyebrow: 'Commercial',
    title: 'Contact the commercial team.',
    lede: 'Advertising, vendor registration, marketplace and business opportunities.',
    image: media.commerceMerch,
    blocks: [{ t: 'form', heading: 'Commercial enquiry', form: 'commercial' }],
  },

  /* ---------------- Media (§9) ---------------- */
  {
    path: '/media',
    eyebrow: 'Media & News',
    title: 'Stories, ideas and insights from the world of sport.',
    lede: 'News, interviews, perspectives, athlete stories, club updates, events and partnerships.',
    image: media.fansCelebrate,
    blocks: [
      { t: 'news', heading: 'Latest news' },
      {
        t: 'list',
        heading: 'Categories',
        items: [
          'Sports News',
          'Football',
          'Clubs and Teams',
          'Athletes',
          'Women in Sport',
          'Sports Business',
          'Technology and Innovation',
          'Events',
          'Partnerships',
          'Impact Stories',
          'Press Releases',
        ],
      },
    ],
  },
  {
    path: '/media/news',
    eyebrow: 'Media & News',
    title: 'News',
    lede: 'Developments across sports, technology and business.',
    image: media.stadiumWide,
    blocks: [{ t: 'news', heading: 'Latest news' }],
  },
  {
    path: '/media/podcasts',
    eyebrow: 'Media & News',
    title: 'Conversations that move sport forward.',
    lede: 'The AfriSport Connect Podcast.',
    image: media.nightMatch,
    blocks: [
      {
        t: 'text',
        body: ['The AfriSport Connect Podcast brings together athletes, leaders, coaches, entrepreneurs, investors, innovators and sports stakeholders to explore the ideas, people and opportunities shaping the future of sport.'],
      },
      {
        t: 'list',
        heading: 'Suggested series',
        items: [
          'The Future of African Football',
          'Sports Business and Investment',
          'Women in Sports',
          'Youth and Talent Development',
          'Sports Technology and Innovation',
          'Leadership in Sports',
          'Sports Entrepreneurship',
          'Sports and Sustainable Development',
        ],
      },
    ],
  },
  {
    path: '/media/videos',
    eyebrow: 'Media & News',
    title: 'Videos',
    lede: 'Sports stories through video.',
    image: media.stadiumTunnel,
    actions: [{ label: 'Watch in the app', to: '/app/tv' }],
    blocks: [{ t: 'text', body: ['We use video and digital storytelling to increase the visibility of sports people, organisations, ideas and opportunities.'] }],
  },
  {
    path: '/media/publications',
    eyebrow: 'Media & News',
    title: 'Publications',
    lede: 'Reports, briefs and insights.',
    image: media.referenceLibrary,
    blocks: [{ t: 'text', body: ['Approved publications, briefs and reports will be listed here as they are released.'] }],
  },
  {
    path: '/media/press',
    eyebrow: 'Media & News',
    title: 'Press centre',
    lede: 'Official information for journalists and media organisations.',
    image: media.stadiumWide,
    blocks: [
      {
        t: 'text',
        body: ['Journalists, editors, broadcasters and media organisations seeking official information, interviews, statements or collaboration are invited to contact the AfriSport Connect communications team.'],
      },
      { t: 'form', heading: 'Media enquiry', form: 'media' },
    ],
  },

  /* ---------------- Impact (§10) ---------------- */
  {
    path: '/impact-csr',
    eyebrow: 'Impact & CSR',
    title: 'Sport as a force for positive change.',
    lede: 'Opportunity, inclusion, economic empowerment and sustainable development.',
    image: media.grassrootsHuddle,
    actions: [{ label: 'Support a project', to: '/impact-csr/donate' }, { label: 'Programmes', to: '/impact-csr/programmes' }],
    blocks: [
      {
        t: 'text',
        body: [
          'We believe the true power of sports extends far beyond the playing field. Through sports, technology, partnerships and community engagement, AfriSport Connect seeks to create opportunities, promote inclusion, support economic empowerment and contribute to sustainable development.',
          'Our impact initiatives are designed to connect resources with meaningful programmes, while strengthening accountability, transparency and measurable results.',
        ],
      },
      {
        t: 'cards',
        heading: 'Explore',
        items: [
          { title: 'Programmes', body: 'Our impact programme areas.', to: '/impact-csr/programmes' },
          { title: 'CSR Partnerships', body: 'Turn corporate purpose into meaningful action.', to: '/impact-csr/csr-partnerships' },
          { title: 'Donate', body: 'Support the game. Change lives.', to: '/impact-csr/donate' },
          { title: 'Impact Reports', body: 'Accountability. Evidence. Impact.', to: '/impact-csr/reports' },
        ],
        cols: 4,
      },
    ],
  },
  {
    path: '/impact-csr/programmes',
    eyebrow: 'Impact & CSR',
    title: 'Impact programme areas.',
    lede: 'Where sport and partnerships can make a difference.',
    image: media.womenFootball,
    blocks: [
      {
        t: 'table',
        heading: 'Focus areas',
        head: ['Programme area', 'Focus'],
        rows: [
          ['Youth empowerment', 'Talent development, leadership, mentorship and entrepreneurship.'],
          ['Women and girls', 'Equitable access, participation, leadership and opportunity in sport.'],
          ['Grassroots sports', 'Community clubs, local facilities and development pathways.'],
          ['Education', 'Learning, scholarships, mentorship and life skills.'],
          ['Economic empowerment', 'Sports entrepreneurship, employability and business development.'],
          ['Technology', 'Digital literacy, access and innovation.'],
          ['Environment', 'Environmental education and responsible sports practices.'],
          ['Health and wellbeing', 'Participation, inclusion and community wellbeing.'],
          ['Peace and cohesion', 'Sports diplomacy, dialogue and community integration.'],
          ['Disability inclusion', 'Accessible and inclusive sporting participation.'],
        ],
      },
    ],
  },
  {
    path: '/impact-csr/csr-partnerships',
    eyebrow: 'Impact & CSR',
    title: 'Turn corporate purpose into meaningful action.',
    lede: 'CSR partnerships for community programmes, empowerment, education and sustainability.',
    image: media.handshakePartner,
    blocks: [
      {
        t: 'text',
        body: ['AfriSport Connect welcomes engagement with companies and institutions seeking to support sports-based community programmes, youth and women empowerment, education, environmental initiatives and digital inclusion. We can explore programme design, implementation partnerships and agreed impact reporting.'],
      },
      { t: 'form', heading: 'Explore CSR partnerships', form: 'csr' },
    ],
  },
  {
    path: '/impact-csr/donate',
    eyebrow: 'Impact & CSR',
    title: 'Support the game. Change lives. Build the future.',
    lede: 'Every contribution can help unlock an opportunity or strengthen a community programme.',
    image: media.youthFootball,
    blocks: [
      {
        t: 'text',
        body: ['Join us in using sports and innovation to create meaningful and lasting change.'],
      },
      {
        t: 'list',
        heading: 'Where support can go',
        items: [
          'Youth sports development',
          'Women and girls in sport',
          'Grassroots clubs',
          'Sports education and mentorship',
          'Environmental programmes',
          'Digital inclusion',
          'Approved project-specific contributions',
          'General impact support',
        ],
      },
      {
        t: 'notice',
        body: 'Online donations are not yet open. Register your interest below and our team will confirm the receiving entity, purpose, applicable fees, restrictions, refund arrangements and how contributions are reported before any payment is taken. We do not imply tax deductibility unless formally confirmed.',
      },
      { t: 'form', heading: 'Register your interest', form: 'donate' },
    ],
  },
  {
    path: '/impact-csr/reports',
    eyebrow: 'Impact & CSR',
    title: 'Accountability. Evidence. Impact.',
    lede: 'Progress communicated responsibly, with verified data.',
    image: media.pitchAerial,
    blocks: [
      {
        t: 'text',
        body: ['We are committed to learning from our work and communicating progress responsibly. Where data is available and verified, our impact reports will share programme activities, outputs, outcomes, lessons and areas for improvement.'],
      },
      {
        t: 'list',
        heading: 'Possible indicators',
        items: [
          'Participants reached',
          'Athletes supported',
          'Clubs engaged',
          'Women and girls participating',
          'People trained',
          'Opportunities facilitated',
          'Communities reached',
          'Programmes implemented',
          'Partnerships established',
          'Environmental activities completed',
        ],
      },
      { t: 'notice', body: 'No impact report has been published yet. Reports appear here once data is verified.' },
    ],
  },

  /* ---------------- Investors (§11) ---------------- */
  {
    path: '/investors',
    eyebrow: 'Investors',
    title: 'Investing in the future of African sports.',
    lede: 'A scalable sports innovation and digital ecosystem with opportunities for collaboration and investment.',
    image: media.investmentCapital,
    actions: [{ label: 'Make an investor enquiry', to: '/investors/enquiry' }, { label: 'Strategic projects', to: '/investors/projects' }],
    blocks: [
      {
        t: 'text',
        body: ['AfriSport Connect is building a scalable sports innovation and digital ecosystem with opportunities for collaboration, investment, technology partnerships and commercial development. We welcome engagement with investors, corporates, institutions and strategic stakeholders interested in the future of African sports.'],
      },
      { t: 'cta', heading: 'Interested in exploring a collaboration?', actions: [{ label: 'Investor enquiries', to: '/investors/enquiry' }, { label: 'Investment framework', to: '/investment' }] },
    ],
  },
  {
    path: '/investors/projects',
    eyebrow: 'Investors',
    title: 'Strategic projects.',
    lede: 'Only projects formally approved for public presentation are listed.',
    image: media.pitchAerial,
    blocks: [
      {
        t: 'list',
        heading: 'Potential project categories',
        items: [
          'Sports academies',
          'Sports infrastructure',
          'Digital sports platforms',
          'Events and competitions',
          'Youth and women’s programmes',
          'Sports technology',
          'Community facilities',
          'Sports entrepreneurship',
        ],
      },
      { t: 'notice', body: 'No project has been approved for public presentation yet. Each approved project page will cover objectives, status, beneficiaries, delivery model, partnership opportunity, expected outcomes, risks and a contact route.' },
    ],
  },
  {
    path: '/investors/enquiry',
    eyebrow: 'Investors',
    title: 'Investor enquiries.',
    lede: 'Share your organisation’s details and areas of interest.',
    image: media.investmentCapital,
    blocks: [
      {
        t: 'text',
        body: ['If you are interested in exploring an investment, strategic collaboration or project partnership with AfriSport Connect, please share your organisation’s details and areas of interest. Our team will review your enquiry and respond through the appropriate channel.'],
      },
      { t: 'form', heading: 'Make an investor enquiry', form: 'investor' },
    ],
  },

  /* ---------------- Contact (§13) ---------------- */
  {
    path: '/contact',
    eyebrow: 'Contact',
    title: 'Let’s connect.',
    lede: 'Athlete, club, fan, sponsor, investor, institution, business, media organisation or development partner — we welcome your enquiry.',
    image: media.stadiumWide,
    blocks: [
      { t: 'form', heading: 'Contact our team', body: 'Select the most relevant category so that your message can be directed to the appropriate team.', form: 'contact' },
      { t: 'form', heading: 'Stay in the loop', body: 'Subscribe to the AfriSport Connect newsletter.', form: 'newsletter' },
    ],
  },
  {
    path: '/contact/support',
    eyebrow: 'Contact',
    title: 'How can we help?',
    lede: 'Answers about the website, Super App, Fan Passport, membership, clubs, events and partnerships.',
    image: media.phoneApp,
    actions: [{ label: 'Read the FAQs', to: '/contact/faqs' }],
    blocks: [
      { t: 'cta', heading: 'Signed in?', body: 'Your help centre and support tickets live in your account.', actions: [{ label: 'Open help', to: '/app/help' }] },
      { t: 'form', heading: 'Submit a support request', form: 'contact' },
    ],
  },
  {
    path: '/contact/faqs',
    eyebrow: 'Contact',
    title: 'Frequently asked questions',
    lede: 'Quick answers to common questions.',
    image: media.phoneApp,
    blocks: [
      {
        t: 'faq',
        heading: 'FAQs',
        items: [
          { q: 'What is AfriSport Connect Limited?', a: 'A sports innovation and empowerment enterprise leveraging technology, strategic partnerships and entrepreneurship to connect people, sports institutions, businesses, opportunities and investment.' },
          { q: 'What is the AfriSport Connect Super App?', a: 'An integrated digital sports ecosystem for fans, athletes, clubs, teams, academies, federations, businesses, sponsors, institutions and communities, available on the web and on mobile.' },
          { q: 'How do I register for a Fan Passport?', a: 'Create a free account from the Register button. Your Fan Passport is your digital supporter identity in the ecosystem.' },
          { q: 'How can a club join the ecosystem?', a: 'Use the club registration form on the Clubs & Teams page, or sign in and create a club request from your account.' },
          { q: 'How can an athlete create a profile?', a: 'Create an account and complete your talent profile in the app, or send an athlete enquiry from the Athletes page.' },
          { q: 'How can an organisation become a partner?', a: 'Complete the partner application. Our team reviews every enquiry and replies through the contact details provided.' },
          { q: 'How do sponsorship opportunities work?', a: 'Sponsorship is tailored to objectives, audiences and agreed deliverables, and is always linked to a written agreement.' },
          { q: 'How can a business advertise?', a: 'Send a commercial enquiry. Placements, audiences and reporting are agreed per campaign.' },
          { q: 'How can I support an impact programme?', a: 'Register your interest on the Donate page or explore CSR partnerships.' },
          { q: 'How do I contact customer support?', a: 'Use the support form on the Contact page, or email the address shown in the footer.' },
        ],
      },
      contactCta,
    ],
  },
];

export const pageByPath = Object.fromEntries(corpPages.map((p) => [p.path, p]));
