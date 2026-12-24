/** English is the source of truth: every other locale must define exactly these keys. */
export const en = {
  'nav.events': 'Events',
  'nav.stories': 'Stories',
  'nav.directory': 'Directory',
  'nav.eventsAndStories': 'Events, stories & directory',
  'nav.myAccount': 'My account',
  'nav.signIn': 'Sign in',
  'nav.joinFree': 'Join free',
  'nav.getApp': 'Get the app',
  'nav.privacy': 'Privacy',
  'nav.terms': 'Terms',
  'lang.label': 'Language',
  'directory.title': 'Business directory',
  'directory.search': 'Search',
  'directory.category': 'Category',
  'directory.allCategories': 'All categories',
  'directory.listYourBusiness': 'List your business',
  'directory.submit': 'Submit for review',
} as const;

export type MessageKey = keyof typeof en;
export type Messages = Record<MessageKey, string>;
