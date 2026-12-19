/**
 * Events we have shown up for and the people we back. Static on purpose: the
 * marketing site has no CMS, so a new event or story is one entry here.
 */

// The folder and file names contain spaces, so every path goes through encodeURI.
const sportsDay = (n: number) => encodeURI(`/images/aviation sportsday/Sports Day -${n}.jpg`);

export type EventPhoto = {
  src: string;
  alt: string;
  caption: string;
  /** CSS object-position, so faces survive the gallery crops. */
  focus?: string;
};

export const aviationSportsDay = {
  slug: 'aviation-sports-day',
  title: 'Aviation Sports Day',
  role: 'Proud sponsor',
  summary:
    'A full day of football, medals and noise with the aviation community — and Afrisport Connect on the touchline as a sponsor.',
  cover: sportsDay(119),
  photos: [
    {
      src: sportsDay(119),
      alt: 'The winning football team lifting the trophy on stage as teammates and supporters celebrate',
      caption: 'Full time. The trophy goes up and the whole stage goes with it.',
      focus: 'center 45%',
    },
    {
      src: sportsDay(121),
      alt: 'Players and supporters crowding around the trophy on stage',
      caption: 'Everyone wants a hand on the cup.',
      focus: 'center 55%',
    },
    {
      src: sportsDay(122),
      alt: 'A team captain receiving a prize envelope with a handshake during the awards ceremony',
      caption: 'Prize giving — a handshake for the captain.',
      focus: 'center 30%',
    },
    {
      src: sportsDay(123),
      alt: 'A prize envelope being presented to the goalkeeper in front of the Aviation Sports Day banner',
      caption: 'The awards kept coming.',
      focus: 'center 35%',
    },
    {
      src: sportsDay(125),
      alt: 'Teams, officials and organisers lined up on stage for a group photograph',
      caption: 'One last team photo before the sun went down.',
      focus: 'center 50%',
    },
  ] satisfies EventPhoto[],
} as const;

/**
 * Ruth Ngei's own photos. Drop files with these names into
 * `public/images/ruthngei/` and they appear; until then the pages fall back to
 * their type-led design (see <StoryPhoto>).
 */
export const ruthPhotos = {
  portrait: '/images/ruthngei/ruth-1.jpg',
  training: '/images/ruthngei/ruth-2.jpg',
  lifting: '/images/ruthngei/ruth-3.jpg',
} as const;

export const ruthStory = {
  to: '/stories/ruth-ngei',
  name: 'Ruth Ngei',
  kicker: 'Strength · Sponsored athlete',
  title: 'The game of numbers.',
  summary:
    'She walked into a gym days before turning 49. At 55 she is the strongest woman in Africa in her class — and we are proud to be in her corner.',
  sourceUrl:
    'https://www.businessdailyafrica.com/bd/lifestyle/health-fitness/ruth-ngei-keeps-growing-muscle-defying-the-science-of-ageing-5566652',
} as const;
