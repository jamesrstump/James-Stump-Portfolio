import { PARTNER_LOGOS } from './assets';

export interface Client {
  name: string;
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

export const ABOUT_COPY = {
  name: 'James Stump',
  title: 'Design Director',
  location: 'Los Angeles / London',
  intro:
    'Designer and director across product, brand, service and retail design. I lead multi\u00ADdisciplinary teams, create systems that drive success, and stay hands-on with design that has impact at a global scale: from Google’s hardware, software and AI launches, to bp’s safety-critical engineering tools.',
  clientsHeading: 'Selected clients',
  findMeHeading: 'Find me',
} as const;

/** L01–L10, left to right, top row then bottom row */
const L = PARTNER_LOGOS;

export const CLIENTS: Client[] = [
  { name: L[0].name, logo: L[0].logo },
  { name: L[1].name, logo: L[1].logo },
  { name: L[2].name, logo: L[2].logo },
  { name: L[3].name, logo: L[3].logo },
  { name: L[4].name, logo: L[4].logo },
  { name: L[5].name, logo: L[5].logo },
  { name: L[6].name, logo: L[6].logo },
  { name: L[7].name, logo: L[7].logo },
  { name: L[8].name, logo: L[8].logo },
  { name: L[9].name, logo: L[9].logo },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'Mail', label: 'Mail', href: 'mailto:jamesrstump@icloud.com', iconKey: 'mail' },
  { name: 'LinkedIn', label: 'LinkedIn', href: 'https://www.linkedin.com/in/jamesrstump', iconKey: 'linkedin' },
];
