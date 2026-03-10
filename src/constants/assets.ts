/**
 * Asset configuration
 * Centralized asset imports organized by category
 */

// Partner logos (L01–L06)
import logoL01 from '../assets/images/L0/L01.png';
import logoL02 from '../assets/images/L0/L02.png';
import logoL03 from '../assets/images/L0/L03.png';
import logoL04 from '../assets/images/L0/L04.png';
import logoL05 from '../assets/images/L0/L05.png';
import logoL06 from '../assets/images/L0/L06.png';

// Team photos (T01–T07) – keyed by imageKey
import teamT01 from '../assets/images/T0/T01.png';
import teamT02 from '../assets/images/T0/T02.png';
import teamT03 from '../assets/images/T0/T03.png';
import teamT04 from '../assets/images/T0/T04.png';
import teamT05 from '../assets/images/T0/T05.png';
import teamT06 from '../assets/images/T0/T06.png';
import teamT07 from '../assets/images/T0/T07.png';

// About page videos
import aboutHeroVideo from '../assets/videos/A0/A0-01.mp4?url';
import aboutHeroVideoMobile from '../assets/videos/A0/A0-01M.mp4?url';

// AI page hero images (A0 folder)
import aiHeroImage from '../assets/images/A0/A01.webp';
import aiHeroImageMobile from '../assets/images/A0/A01M.png';

// P001 (Gemini) videos - MP4
import p001HeroVideo from '../assets/videos/P0/P001/mp4/P001-01.mp4?url';
import p001HeroVideoMobile from '../assets/videos/P0/P001/mp4/P001-01M.mp4?url';
import p001LeftVideo from '../assets/videos/P0/P001/mp4/P001-02.mp4?url';
import p001RightVideo from '../assets/videos/P0/P001/mp4/P001-03.mp4?url';

// P001 (Gemini) videos - WebM
import p001HeroVideoWebm from '../assets/videos/P0/P001/webm/P001-01.webm?url';
import p001HeroVideoMobileWebm from '../assets/videos/P0/P001/webm/P001-01M.webm?url';
import p001LeftVideoWebm from '../assets/videos/P0/P001/webm/P001-02.webm?url';
import p001RightVideoWebm from '../assets/videos/P0/P001/webm/P001-03.webm?url';

// P001 (Gemini) poster images
import p001HeroPoster from '../assets/videos/P0/P001/jpeg/P001-01.jpg';
import p001HeroMobilePoster from '../assets/videos/P0/P001/jpeg/P001-01M.jpg';
import p001LeftPoster from '../assets/videos/P0/P001/jpeg/P001-02.jpg';
import p001RightPoster from '../assets/videos/P0/P001/jpeg/P001-03.jpg';

// Selected work (P002 + P005) – order: P002-01, P002-05, P005-01, P005-02, P005-03, P002-07
import p002HeroVideo from '../assets/videos/P0/P002/mp4/P002-01.mp4?url';
import p002HeroVideoMobile from '../assets/videos/P0/P002/mp4/P002-01M.mp4?url';
import p002Large2Video from '../assets/videos/P0/P002/mp4/P002-05.mp4?url';
import p002LastVideo from '../assets/videos/P0/P002/mp4/P002-07.mp4?url';

// P003 (Pixel) videos - MP4
import p003HeroVideo from '../assets/videos/P0/P003/mp4/P003-01.mp4?url';
import p003HeroVideoMobile from '../assets/videos/P0/P003/mp4/P003-01M.mp4?url';

// P003 (Pixel) videos - WebM
import p003HeroVideoWebm from '../assets/videos/P0/P003/webm/P003-01.webm?url';
import p003HeroVideoMobileWebm from '../assets/videos/P0/P003/webm/P003-01M.webm?url';

// P003 (Pixel) poster images
import p003HeroPoster from '../assets/videos/P0/P003/jpeg/P003-01.jpg';
import p003HeroMobilePoster from '../assets/videos/P0/P003/jpeg/P003-01M.jpg';

// P004 (Chromebook) videos - MP4
import p004TopVideo from '../assets/videos/P0/P004/mp4/P004-04.mp4?url';
import p004TopVideoMobile from '../assets/videos/P0/P004/mp4/P004-04M.mp4?url';
import p004HeroVideo from '../assets/videos/P0/P004/mp4/P004-01.mp4?url';
import p004HeroVideoMobile from '../assets/videos/P0/P004/mp4/P004-01M.mp4?url';
import p004LeftVideo from '../assets/videos/P0/P004/mp4/P004-02.mp4?url';
import p004RightVideo from '../assets/videos/P0/P004/mp4/P004-03.mp4?url';
import p004GamingHeroVideo from '../assets/videos/P0/P004/mp4/P004-08.mp4?url';
import p004GamingHeroVideoMobile from '../assets/videos/P0/P004/mp4/P004-08M.mp4?url';
import p004GamingLeftVideo from '../assets/videos/P0/P004/mp4/P004-09.mp4?url';
import p004GamingRightVideo from '../assets/videos/P0/P004/mp4/P004-10.mp4?url';

// P005 (Polk) videos - MP4
import p005HeroVideo from '../assets/videos/P0/P005/mp4/P005-01.mp4?url';
import p005HeroVideoMobile from '../assets/videos/P0/P005/mp4/P005-01M.mp4?url';
import p005LeftVideo from '../assets/videos/P0/P005/mp4/P005-02.mp4?url';
import p005RightVideo from '../assets/videos/P0/P005/mp4/P005-03.mp4?url';

// P005 (Polk) videos - WebM
import p005HeroVideoWebm from '../assets/videos/P0/P005/webm/P005-01.webm?url';
import p005HeroVideoMobileWebm from '../assets/videos/P0/P005/webm/P005-01M.webm?url';
import p005LeftVideoWebm from '../assets/videos/P0/P005/webm/P005-02.webm?url';
import p005RightVideoWebm from '../assets/videos/P0/P005/webm/P005-03.webm?url';

// P005 (Polk) poster images – currently null (no jpeg fallbacks yet)
const p005HeroPoster: string | null = null;
const p005HeroMobilePoster: string | null = null;
const p005LeftPoster: string | null = null;
const p005RightPoster: string | null = null;

// P004 (Chromebook) top hero poster (fallback while P004-04 video loads)
import p004TopPoster from '../assets/videos/P0/P004/jpeg/P004-05.jpg';
import p004TopPosterMobile from '../assets/videos/P0/P004/jpeg/P004-05M.jpg';

// P004 (Chromebook) WebM and poster – currently null
const p004HeroVideoWebm: string | null = null;
const p004HeroVideoMobileWebm: string | null = null;
const p004LeftVideoWebm: string | null = null;
const p004RightVideoWebm: string | null = null;
const p004GamingHeroVideoWebm: string | null = null;
const p004GamingHeroVideoMobileWebm: string | null = null;
const p004GamingLeftVideoWebm: string | null = null;
const p004GamingRightVideoWebm: string | null = null;
const p004HeroPoster: string | null = null;
const p004HeroMobilePoster: string | null = null;
const p004LeftPoster: string | null = null;
const p004RightPoster: string | null = null;
const p004GamingHeroPoster: string | null = null;
const p004GamingHeroMobilePoster: string | null = null;
const p004GamingLeftPoster: string | null = null;
const p004GamingRightPoster: string | null = null;

// Partner logos configuration
export const PARTNER_LOGOS = [
  { logo: logoL01, name: 'Google' },
  { logo: logoL02, name: 'Olympics' },
  { logo: logoL03, name: 'T-Mobile' },
  { logo: logoL04, name: 'Nike' },
  { logo: logoL05, name: 'Coca Cola' },
  { logo: logoL06, name: 'Woolworths Group' },
] as const;

// Team photos – keyed by imageKey (T01–T07)
export const TEAM_PHOTOS: Record<string, string> = {
  T01: teamT01,
  T02: teamT02,
  T03: teamT03,
  T04: teamT04,
  T05: teamT05,
  T06: teamT06,
  T07: teamT07,
};

// About page assets
export const ABOUT_ASSETS = {
  hero: {
    desktop: aboutHeroVideo,
    mobile: aboutHeroVideoMobile,
  },
} as const;

// AI page assets
export const AI_ASSETS = {
  hero: {
    desktop: aiHeroImage,
    mobile: aiHeroImageMobile,
  },
} as const;

// Project assets configuration (internal keys remain gemini, pixel, etc.)
export const PROJECT_ASSETS = {
  gemini: {
    hero: {
      desktop: p001HeroVideo,
      mobile: p001HeroVideoMobile,
      webm: {
        desktop: p001HeroVideoWebm,
        mobile: p001HeroVideoMobileWebm,
      },
      poster: {
        desktop: p001HeroPoster,
        mobile: p001HeroMobilePoster,
      },
    },
    left: {
      video: p001LeftVideo,
      webm: p001LeftVideoWebm,
      poster: p001LeftPoster,
    },
    right: {
      video: p001RightVideo,
      webm: p001RightVideoWebm,
      poster: p001RightPoster,
    },
  },
  pixel: {
    hero: {
      desktop: p003HeroVideo,
      mobile: p003HeroVideoMobile,
      webm: {
        desktop: p003HeroVideoWebm,
        mobile: p003HeroVideoMobileWebm,
      },
      poster: {
        desktop: p003HeroPoster,
        mobile: p003HeroMobilePoster,
      },
    },
  },
  selectedWork: {
    items: [
      { desktop: p002HeroVideo, mobile: p002HeroVideoMobile },
      { desktop: p002Large2Video, mobile: p002Large2Video },
      {
        desktop: p005HeroVideo,
        mobile: p005HeroVideoMobile,
        webm: { desktop: p005HeroVideoWebm, mobile: p005HeroVideoMobileWebm },
        poster: { desktop: p005HeroPoster, mobile: p005HeroMobilePoster },
      },
      {
        desktop: p005LeftVideo,
        mobile: p005LeftVideo,
        webm: { desktop: p005LeftVideoWebm, mobile: p005LeftVideoWebm },
        poster: { desktop: p005LeftPoster, mobile: p005LeftPoster },
      },
      {
        desktop: p005RightVideo,
        mobile: p005RightVideo,
        webm: { desktop: p005RightVideoWebm, mobile: p005RightVideoWebm },
        poster: { desktop: p005RightPoster, mobile: p005RightPoster },
      },
      { desktop: p002LastVideo, mobile: p002LastVideo },
    ],
  },
  chromebook: {
    topHero: {
      desktop: p004TopVideo,
      mobile: p004TopVideoMobile,
      poster: {
        desktop: p004TopPoster,
        mobile: p004TopPosterMobile,
      },
    },
    hero: {
      desktop: p004HeroVideo,
      mobile: p004HeroVideoMobile,
      webm: {
        desktop: p004HeroVideoWebm,
        mobile: p004HeroVideoMobileWebm,
      },
      poster: {
        desktop: p004HeroPoster,
        mobile: p004HeroMobilePoster,
      },
    },
    left: {
      video: p004LeftVideo,
      webm: p004LeftVideoWebm,
      poster: p004LeftPoster,
    },
    right: {
      video: p004RightVideo,
      webm: p004RightVideoWebm,
      poster: p004RightPoster,
    },
    gamingHero: {
      desktop: p004GamingHeroVideo,
      mobile: p004GamingHeroVideoMobile,
      webm: {
        desktop: p004GamingHeroVideoWebm,
        mobile: p004GamingHeroVideoMobileWebm,
      },
      poster: {
        desktop: p004GamingHeroPoster,
        mobile: p004GamingHeroMobilePoster,
      },
    },
    gamingLeft: {
      video: p004GamingLeftVideo,
      webm: p004GamingLeftVideoWebm,
      poster: p004GamingLeftPoster,
    },
    gamingRight: {
      video: p004GamingRightVideo,
      webm: p004GamingRightVideoWebm,
      poster: p004GamingRightPoster,
    },
  },
} as const;
