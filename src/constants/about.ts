import { PARTNER_LOGOS } from './assets';

export interface Client {
  name: string;
  discipline: string;
  /** Colour logo from src/assets/images/L0, L01–L10 */
  logo: string;
  /** Optical size tweak for wide/tall marks (1 = default) */
  scale?: number;
}

export interface SocialLink {
  name: string;
  /** Shown in place of the Find me heading while this icon is hovered. */
  label: string;
  href: string;
  iconKey: 'mail' | 'linkedin';
}

export interface LocationConfig {
  id: 'la' | 'london';
  label: string;
  timeZone: string;
}

export const ABOUT_COPY = {
  name: 'James Stump',
  title: 'Design Director',
  intro:
    'Designer and director across product, brand, service and retail design. I lead multi\u00ADdisciplinary teams, create systems that drive success, and stay hands-on with design that has impact at a global scale: from Google’s hardware, software and AI launches, to bp’s safety-critical engineering tools.',
  clientsHeading: 'Selected clients',
  findMeHeading: 'Find me',
} as const;

/** Location module: change CURRENT_LOCATION to 'london' after the move */
export const LOCATIONS: LocationConfig[] = [
  { id: 'la', label: 'Los Angeles', timeZone: 'America/Los_Angeles' },
  { id: 'london', label: 'Los Angeles / London', timeZone: 'Europe/London' },
];
export const CURRENT_LOCATION: LocationConfig['id'] = 'london';
/** Flip to true to show a live local clock beside the current city. */
export const SHOW_LIVE_TIME = false;
/** When true, every About text size is 16px. When false, the name is 28px and the rest is 20px. */
export const ABOUT_UNIFIED_TYPE = true;
export const ABOUT_UNIFIED_FONT_SIZE = '16px';

/** L01–L10, left to right, top row then bottom row */
const L = PARTNER_LOGOS;

export const CLIENTS: Client[] = [
  { name: L[0].name, discipline: 'Retail marketing', logo: L[0].logo }, // TODO: broaden to launch work?
  { name: L[1].name, discipline: '', logo: L[1].logo },
  { name: L[2].name, discipline: '', logo: L[2].logo },
  { name: L[3].name, discipline: 'Retail marketing', logo: L[3].logo },
  { name: L[4].name, discipline: 'Web design', logo: L[4].logo },
  { name: L[5].name, discipline: 'Service & product design', logo: L[5].logo },
  { name: L[6].name, discipline: '', logo: L[6].logo },
  { name: L[7].name, discipline: 'TODO', logo: L[7].logo },
  { name: L[8].name, discipline: 'Service design', logo: L[8].logo },
  { name: L[9].name, discipline: '', logo: L[9].logo },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'Mail', label: 'Mail', href: 'mailto:jamesrstump@icloud.com', iconKey: 'mail' },
  { name: 'LinkedIn', label: 'LinkedIn', href: 'https://www.linkedin.com/in/jamesrstump', iconKey: 'linkedin' },
];

/** Photo strip is built but hidden until photos are ready */
export const SHOW_PHOTO_STRIP = false;
export const PHOTO_STRIP: { src: string; alt: string }[] = [];
