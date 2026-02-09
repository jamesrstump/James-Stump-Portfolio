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

// Team photos - 7 leadership team members (flat folder)
import teamAmanPaul from '../assets/images/team/Aman Paul - Strategy.png';
import teamBenAldred from '../assets/images/team/Ben Aldred : Design.png';
import teamDusanHamlin from '../assets/images/team/Dusan Hamlin : CEO.png';
import teamHarryBibracherNewell from '../assets/images/team/Harry Bibracher-Newell : Finance.png';
import teamJaneS from '../assets/images/team/Jane S : Managing Director UK.png';
import teamLynetteWebb from '../assets/images/team/Lynette Webb : AI.png';
import teamToriJefferson from '../assets/images/team/Tori Jefferson : Managing Director US.png';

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

// Chromebook videos - MP4
import chromebookHeroVideo from '../assets/videos/work/chromebook/mp4/tp-chromebook-hero.mp4?url';
import chromebookHeroVideoMobile from '../assets/videos/work/chromebook/mp4/mobile-tp-chromebook-hero.mp4?url';
import chromebookLeftVideo from '../assets/videos/work/chromebook/mp4/tp-chromebook-left.mp4?url';
import chromebookRightVideo from '../assets/videos/work/chromebook/mp4/tp-chromebook-right.mp4?url';
import chromebookGamingHeroVideo from '../assets/videos/work/chromebook/mp4/tp-chromebook-gaming-hero.mp4?url';
import chromebookGamingHeroVideoMobile from '../assets/videos/work/chromebook/mp4/mobile-tp-chromebook-gaming-hero.mp4?url';
import chromebookGamingLeftVideo from '../assets/videos/work/chromebook/mp4/tp-chromebook-gaming-left.mp4?url';
import chromebookGamingRightVideo from '../assets/videos/work/chromebook/mp4/tp-chromebook-gaming-right.mp4?url';

// Chromebook WebM videos (optional, for better compression)
// Currently only MP4s are available
const chromebookHeroVideoWebm: string | null = null;
const chromebookHeroVideoMobileWebm: string | null = null;
const chromebookLeftVideoWebm: string | null = null;
const chromebookRightVideoWebm: string | null = null;
const chromebookGamingHeroVideoWebm: string | null = null;
const chromebookGamingHeroVideoMobileWebm: string | null = null;
const chromebookGamingLeftVideoWebm: string | null = null;
const chromebookGamingRightVideoWebm: string | null = null;

// Chromebook poster images (optional fallback)
// Currently only MP4s are available
const chromebookHeroPoster: string | null = null;
const chromebookHeroMobilePoster: string | null = null;
const chromebookLeftPoster: string | null = null;
const chromebookRightPoster: string | null = null;
const chromebookGamingHeroPoster: string | null = null;
const chromebookGamingHeroMobilePoster: string | null = null;
const chromebookGamingLeftPoster: string | null = null;
const chromebookGamingRightPoster: string | null = null;

// Partner logos configuration
export const PARTNER_LOGOS = [
  { logo: googleLogo, name: 'Google' },
  { logo: olympicsLogo, name: 'Olympics' },
  { logo: tmobileLogo, name: 'T-Mobile' },
  { logo: nikeLogo, name: 'Nike' },
  { logo: cocaColaLogo, name: 'Coca Cola' },
  { logo: woolworthsLogo, name: 'Woolworths Group' },
] as const;

// Team photos mapping - 7 leadership team (filename without extension → image)
export const TEAM_PHOTOS = {
  'Aman Paul - Strategy': teamAmanPaul,
  'Ben Aldred : Design': teamBenAldred,
  'Dusan Hamlin : CEO': teamDusanHamlin,
  'Harry Bibracher-Newell : Finance': teamHarryBibracherNewell,
  'Jane S : Managing Director UK': teamJaneS,
  'Lynette Webb : AI': teamLynetteWebb,
  'Tori Jefferson : Managing Director US': teamToriJefferson,
} as const;

/** Display order for leadership team on About page */
export const TEAM_DISPLAY_ORDER: (keyof typeof TEAM_PHOTOS)[] = [
  'Aman Paul - Strategy',
  'Ben Aldred : Design',
  'Dusan Hamlin : CEO',
  'Harry Bibracher-Newell : Finance',
  'Jane S : Managing Director UK',
  'Lynette Webb : AI',
  'Tori Jefferson : Managing Director US',
];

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
  chromebook: {
    hero: {
      desktop: chromebookHeroVideo,
      mobile: chromebookHeroVideoMobile,
      webm: {
        desktop: chromebookHeroVideoWebm,
        mobile: chromebookHeroVideoMobileWebm,
      },
      poster: {
        desktop: chromebookHeroPoster,
        mobile: chromebookHeroMobilePoster,
      },
    },
    left: {
      video: chromebookLeftVideo,
      webm: chromebookLeftVideoWebm,
      poster: chromebookLeftPoster,
    },
    right: {
      video: chromebookRightVideo,
      webm: chromebookRightVideoWebm,
      poster: chromebookRightPoster,
    },
    gamingHero: {
      desktop: chromebookGamingHeroVideo,
      mobile: chromebookGamingHeroVideoMobile,
      webm: {
        desktop: chromebookGamingHeroVideoWebm,
        mobile: chromebookGamingHeroVideoMobileWebm,
      },
      poster: {
        desktop: chromebookGamingHeroPoster,
        mobile: chromebookGamingHeroMobilePoster,
      },
    },
    gamingLeft: {
      video: chromebookGamingLeftVideo,
      webm: chromebookGamingLeftVideoWebm,
      poster: chromebookGamingLeftPoster,
    },
    gamingRight: {
      video: chromebookGamingRightVideo,
      webm: chromebookGamingRightVideoWebm,
      poster: chromebookGamingRightPoster,
    },
  },
} as const;
