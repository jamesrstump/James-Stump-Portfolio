/**
 * Asset configuration
 * Centralized asset imports organized by category
 */

// Partner logos
import googleLogo from '../assets/images/partners/partner-google.png';
import olympicsLogo from '../assets/images/partners/partner-ioc.png';
import tmobileLogo from '../assets/images/partners/partner-tmobile.png';
import nikeLogo from '../assets/images/partners/partner-nike.png';
import cocaColaLogo from '../assets/images/partners/partner-cokacola.png';
import woolworthsLogo from '../assets/images/partners/partner-woolworthsgroup.png';

// Team placeholder
import teamPlaceholder from '../assets/images/team/James Stump : Design.png';

// About page videos
import aboutHeroVideo from '../assets/videos/about/tp-about-hero.mp4?url';
import aboutHeroVideoMobile from '../assets/videos/about/mobile-tp-about-hero.mp4?url';

// Google Gemini videos - MP4
import googleHeroVideo from '../assets/videos/work/gemini/mp4/tp-gemini-hero.mp4?url';
import googleHeroVideoMobile from '../assets/videos/work/gemini/mp4/mobile-tp-gemini-hero.mp4?url';
import googleLeftVideo from '../assets/videos/work/gemini/mp4/tp-gemini-left.mp4?url';
import googleRightVideo from '../assets/videos/work/gemini/mp4/tp-gemini-right.mp4?url';

// Google Gemini videos - WebM (optional, for better compression)
import googleHeroVideoWebm from '../assets/videos/work/gemini/webm/tp-gemini-hero.webm?url';
import googleHeroVideoMobileWebm from '../assets/videos/work/gemini/webm/mobile-tp-gemini-hero.webm?url';
import googleLeftVideoWebm from '../assets/videos/work/gemini/webm/tp-gemini-left.webm?url';
import googleRightVideoWebm from '../assets/videos/work/gemini/webm/tp-gemini-right.webm?url';

// Google Gemini poster images (optional fallback)
import googleHeroPoster from '../assets/videos/work/gemini/jpeg/tp-gemini-hero.jpg';
import googleHeroMobilePoster from '../assets/videos/work/gemini/jpeg/mobile-tp-gemini-hero.jpg';
import googleLeftPoster from '../assets/videos/work/gemini/jpeg/tp-gemini-left.jpg';
import googleRightPoster from '../assets/videos/work/gemini/jpeg/tp-gemini-right.jpg';

// Polk Audio videos - MP4
import polkHeroVideo from '../assets/videos/work/polk/mp4/tp-polk-hero.mp4?url';
import polkHeroVideoMobile from '../assets/videos/work/polk/mp4/mobile-tp-polk-hero.mp4?url';
import polkLeftVideo from '../assets/videos/work/polk/mp4/tp-polk-left.mp4?url';
import polkRightVideo from '../assets/videos/work/polk/mp4/tp-polk-right.mp4?url';

// Polk Audio WebM videos (optional, for better compression)
// TODO: Uncomment these imports once WebM files are uploaded to polk/webm/
const polkHeroVideoWebm: string | null = null;
const polkHeroVideoMobileWebm: string | null = null;
const polkLeftVideoWebm: string | null = null;
const polkRightVideoWebm: string | null = null;

// Polk Audio poster images (optional fallback)
// TODO: Uncomment these imports once JPEG files are uploaded to polk/jpeg/
const polkHeroPoster: string | null = null;
const polkHeroMobilePoster: string | null = null;
const polkLeftPoster: string | null = null;
const polkRightPoster: string | null = null;

// Partner logos configuration
export const PARTNER_LOGOS = [
  { logo: googleLogo, name: 'Google' },
  { logo: olympicsLogo, name: 'Olympics' },
  { logo: tmobileLogo, name: 'T-Mobile' },
  { logo: nikeLogo, name: 'Nike' },
  { logo: cocaColaLogo, name: 'Coca Cola' },
  { logo: woolworthsLogo, name: 'Woolworths Group' },
] as const;

// Team placeholder
export const TEAM_PLACEHOLDER = teamPlaceholder;

// About page assets
export const ABOUT_ASSETS = {
  hero: {
    desktop: aboutHeroVideo,
    mobile: aboutHeroVideoMobile,
  },
} as const;

// Project assets configuration
export const PROJECT_ASSETS = {
  gemini: {
    hero: {
      desktop: googleHeroVideo,
      mobile: googleHeroVideoMobile,
      webm: {
        desktop: googleHeroVideoWebm,
        mobile: googleHeroVideoMobileWebm,
      },
      poster: {
        desktop: googleHeroPoster,
        mobile: googleHeroMobilePoster,
      },
    },
    left: {
      video: googleLeftVideo,
      webm: googleLeftVideoWebm,
      poster: googleLeftPoster,
    },
    right: {
      video: googleRightVideo,
      webm: googleRightVideoWebm,
      poster: googleRightPoster,
    },
  },
  polk: {
    hero: {
      desktop: polkHeroVideo,
      mobile: polkHeroVideoMobile,
      webm: {
        desktop: polkHeroVideoWebm,
        mobile: polkHeroVideoMobileWebm,
      },
      poster: {
        desktop: polkHeroPoster,
        mobile: polkHeroMobilePoster,
      },
    },
    left: {
      video: polkLeftVideo,
      webm: polkLeftVideoWebm,
      poster: polkLeftPoster,
    },
    right: {
      video: polkRightVideo,
      webm: polkRightVideoWebm,
      poster: polkRightPoster,
    },
  },
} as const;
