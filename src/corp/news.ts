/**
 * Featured stories, written for AfriSport Connect from public reporting (sources linked on each story).
 * Dates are the reporting dates. Images are from the AfriSport Connect library.
 */
export type Story = {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  body: string[];
  image: string;
  imageAlt: string;
  source: { name: string; url: string };
};

export const stories: Story[] = [
  {
    slug: 'bayern-munich-ajax-to-open-raila-odinga-international-stadium',
    title: 'Bayern Munich and Ajax to open Nairobi’s new Raila Odinga International Stadium',
    category: 'Football',
    date: '2026-12-25',
    excerpt:
      'Two of Europe’s biggest clubs will play the opening match at Kenya’s new 60,000-seat stadium on 5 January 2027, President William Ruto has announced.',
    body: [
      'Germany’s Bayern Munich and the Netherlands’ Ajax Amsterdam will travel to Kenya to open the new Raila Odinga International Stadium (formerly Talanta Sports City) on 5 January 2027, according to an announcement by President William Ruto.',
      'The 60,000-seat venue is the first major sports arena built by the Kenyan government since the Moi Sports Centre, Kasarani, in 1987. It is designed with goal-line technology, VAR support, 52 sky boxes and a hybrid pitch.',
      'The choice of two European sides has prompted debate among local supporters, some of whom say a national landmark should first celebrate Kenyan football. President Ruto said the match will be delivered through corporate partnership and a self-sustaining commercial model, showing that world-class sport can attract private investment and create opportunities for young people.',
      'For African football’s digital ecosystem, the opening is a reminder of the commercial and community value that big matches, venues and partnerships can unlock, which is exactly the space AfriSport Connect is built for.',
    ],
    image: '/images/stadium-wide.jpg',
    imageAlt: 'A packed football stadium under floodlights',
    source: {
      name: 'EWN',
      url: 'https://www.ewn.co.za/bayern-vs-ajax-in-nairobi-landmark-stadium-opening-sparks-local-football-debate/',
    },
  },
  {
    slug: 'talanta-stadium-92-percent-complete',
    title: 'Talanta stadium 92% complete as Kenya prepares for AFCON 2027',
    category: 'Stadiums & infrastructure',
    date: '2026-08-25',
    excerpt:
      'The Raila Odinga International Stadium inside the Talanta Sports Complex is nearly finished, with the pitch ready and screens, skyboxes and turnstiles in progress.',
    body: [
      'Kenya’s Sports Minister, Salim Mvurya, said after a site inspection that the Raila Odinga International Stadium, inside the Talanta Sports Complex in Nairobi, is 92% complete.',
      'The main pitch is ready and only needs grass stitching. Crews are testing LED screens and sound systems, building VIP skyboxes and installing entry turnstiles, while roads and railway links are being built to connect the stadium to nearby areas.',
      'It is Kenya’s most significant stadium investment in nearly four decades. Kenya is also building 32 additional sports facilities across the country to nurture local talent.',
    ],
    image: '/images/stadium-empty.jpg',
    imageAlt: 'An empty football stadium before kick-off',
    source: {
      name: 'EWN',
      url: 'https://www.ewn.co.za/kenyas-biggest-stadium-project-since-1987-takes-shape-for-afcon/',
    },
  },
  {
    slug: 'afcon-2027-kenya-uganda-tanzania',
    title: 'AFCON 2027: three East African nations will host Africa’s biggest tournament',
    category: 'AFCON 2027',
    date: '2026-08-25',
    excerpt:
      'Kenya, Uganda and Tanzania will jointly host the 36th Africa Cup of Nations from 19 June to 17 July 2027, a first for three countries.',
    body: [
      'Kenya, Uganda and Tanzania will host the 36th edition of the Africa Cup of Nations from 19 June to 17 July 2027. It is the first time three nations have jointly organised the continent’s biggest sports tournament.',
      'Kenya’s centrepiece will be the new Raila Odinga International Stadium in Nairobi, with the country preparing roads, rail links and additional sports facilities ahead of the tournament.',
    ],
    image: '/images/fans-celebrate.jpg',
    imageAlt: 'Football fans celebrating in the stands',
    source: {
      name: 'EWN',
      url: 'https://www.ewn.co.za/kenyas-biggest-stadium-project-since-1987-takes-shape-for-afcon/',
    },
  },
];
