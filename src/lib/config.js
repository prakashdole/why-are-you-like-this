// Shared constants. Section ids, easter eggs and defaults live here so every component agrees.

export const SECTIONS = {
  hero: 'hero',
  features: 'features',
  playground: 'playground',
  login: 'login',
  settings: 'settings',
  reviews: 'reviews',
  feedback: 'feedback',
  stayHome: 'stay-home',
  footer: 'footer',
};

// "Language" only translates button labels (through <Btn> or useChaos().L). The rest stays English. On purpose.
export const LANGS = {
  en: { name: 'English', t: (s) => s },
  pirate: { name: 'Pirate', t: (s) => `Arr, ${s}!` },
  shakespeare: { name: 'Shakespearean', t: (s) => `Prithee, ${s}` },
  corporate: { name: 'Corporate', t: (s) => `Synergise ${s}` },
  hinglish: { name: 'Hinglish', t: (s) => `${s} karo na` },
  manglish: { name: 'Manglish', t: (s) => `${s} cheyyu` },
  genz: { name: 'Gen Z', t: (s) => `${s} fr fr` },
};

export const DEFAULT_SETTINGS = {
  brightness: 50, // 0-100, drives corner radius
  volume: 5, // 0-11, drives root font size
  darkOne: false, // dark mode for exactly one element (.dark-target)
  lang: 'en',
};

export const DEFAULT_BRAINROT = {
  productivity: 67, // drives marquee speed
  confusion: 100, // drives section-title tilt
  sense: 0, // drives opacity of .common-sense elements
  aura: 50, // drives .aura-scale (the penguin). Displayed as "infinite" regardless.
  delusion: 100, // drives the background dot size
};

export const EGGS = {
  clickMe: { title: 'Clicked CLICK ME', hint: 'Catch the big button at the top.' },
  cookies: { title: 'Negotiated with cookies', hint: 'Answer the cookie banner. Any answer.' },
  duel: { title: 'Picked a side', hint: 'Washington or Ezhuthachan. Choose wisely.' },
  almostLogin: { title: 'Almost logged in', hint: 'Survive the Impossible Login.' },
  savedSettings: { title: 'Saved settings (allegedly)', hint: 'Save your settings. Really save them.' },
  madeWorse: { title: 'Made it worse', hint: 'Leave honest feedback.' },
  why67: { title: 'Reached 67', hint: 'Ask "Why 67?" until it answers.' },
  penguin: { title: 'Bothered the penguin', hint: 'He has priorities. Interrupt them.' },
  premium: { title: 'Upgraded to nothing', hint: 'Go Premium. Receive nothing.' },
  logo: { title: 'Found the Forbidden Tab', hint: 'The logo wants attention. Five times.' },
  noIdea: { title: 'Admitted it', hint: 'Somewhere forbidden, a giant button waits.' },
  tinyButton: { title: 'Caught the tiny button', hint: 'It appears. It vanishes. Be quick.' },
  copyright: { title: 'Questioned the copyright', hint: 'Legal text is clickable now.' },
  footerHover: { title: 'Read the invisible ink', hint: 'Hover near the bottom of the page.' },
  dontPress: { title: 'Pressed it anyway', hint: 'A button is begging you not to.' },
  footer: { title: 'Reached the footer', hint: 'Scroll all the way down. Bro.' },
};

export const EGG_IDS = Object.keys(EGGS);
export const EGG_COUNT = EGG_IDS.length;
