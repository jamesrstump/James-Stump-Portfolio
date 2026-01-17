import React, { useState, useEffect, useRef } from 'react';
import googleLogo from './assets/images/partners/partner-google.png';
import olympicsLogo from './assets/images/partners/partner-ioc.png';
import tmobileLogo from './assets/images/partners/partner-tmobile.png';
import nikeLogo from './assets/images/partners/partner-nike.png';
import cocaColaLogo from './assets/images/partners/partner-cokacola.png';
import woolworthsLogo from './assets/images/partners/partner-woolworthsgroup.png';
import teamPlaceholder from './assets/images/team/James Stump : Design.png';
import aboutHeroVideo from './assets/videos/about/tp-about-hero.mp4?url';

// Google Gemini videos - organized by type in subfolders
import googleHeroVideo from './assets/videos/work/gemini/mp4/tp-gemini-hero.mp4?url';
import googleHeroVideoMobile from './assets/videos/work/gemini/mp4/mobile-tp-gemini-hero.mp4?url';
import googleLeftVideo from './assets/videos/work/gemini/mp4/tp-gemini-left.mp4?url';
import googleRightVideo from './assets/videos/work/gemini/mp4/tp-gemini-right.mp4?url';

// Google Gemini WebM videos (optional, for better compression)
import googleHeroVideoWebm from './assets/videos/work/gemini/webm/tp-gemini-hero.webm?url';
import googleHeroVideoMobileWebm from './assets/videos/work/gemini/webm/mobile-tp-gemini-hero.webm?url';
import googleLeftVideoWebm from './assets/videos/work/gemini/webm/tp-gemini-left.webm?url';
import googleRightVideoWebm from './assets/videos/work/gemini/webm/tp-gemini-right.webm?url';

// Google Gemini poster images (optional fallback)
import googleHeroPoster from './assets/videos/work/gemini/jpeg/tp-gemini-hero.jpg';
import googleHeroMobilePoster from './assets/videos/work/gemini/jpeg/mobile-tp-gemini-hero.jpg';
import googleLeftPoster from './assets/videos/work/gemini/jpeg/tp-gemini-left.jpg';
import googleRightPoster from './assets/videos/work/gemini/jpeg/tp-gemini-right.jpg';

// Puma videos - organized by type in subfolders
// TODO: Uncomment these imports once MP4 files are uploaded to Puma/mp4/
// Uncomment when ready:
// import pumaHeroVideo from './assets/videos/work/Puma/mp4/puma-hero.mp4?url';
// import pumaHeroVideoMobile from './assets/videos/work/Puma/mp4/mobile-puma-hero.mp4?url';
// import pumaLeftVideo from './assets/videos/work/Puma/mp4/puma-left.mp4?url';
// import pumaRightVideo from './assets/videos/work/Puma/mp4/puma-right.mp4?url';
const pumaHeroVideo = null;
const pumaHeroVideoMobile = null;
const pumaLeftVideo = null;
const pumaRightVideo = null;

// Puma WebM videos (optional, for better compression)
// TODO: Uncomment these imports once WebM files are uploaded to Puma/webm/
// let pumaHeroVideoWebm = null;
// let pumaHeroVideoMobileWebm = null;
// let pumaLeftVideoWebm = null;
// let pumaRightVideoWebm = null;
// Uncomment when ready:
// import pumaHeroVideoWebm from './assets/videos/work/Puma/webm/puma-hero.webm?url';
// import pumaHeroVideoMobileWebm from './assets/videos/work/Puma/webm/mobile-puma-hero.webm?url';
// import pumaLeftVideoWebm from './assets/videos/work/Puma/webm/puma-left.webm?url';
// import pumaRightVideoWebm from './assets/videos/work/Puma/webm/puma-right.webm?url';
const pumaHeroVideoWebm = null;
const pumaHeroVideoMobileWebm = null;
const pumaLeftVideoWebm = null;
const pumaRightVideoWebm = null;

// Puma poster images (optional fallback)
// TODO: Uncomment these imports once JPG files are uploaded to Puma/jpg/
// let pumaHeroPoster = null;
// let pumaHeroMobilePoster = null;
// let pumaLeftPoster = null;
// let pumaRightPoster = null;
// Uncomment when ready:
// import pumaHeroPoster from './assets/videos/work/Puma/jpg/puma-hero.jpg';
// import pumaHeroMobilePoster from './assets/videos/work/Puma/jpg/mobile-puma-hero.jpg';
// import pumaLeftPoster from './assets/videos/work/Puma/jpg/puma-left.jpg';
// import pumaRightPoster from './assets/videos/work/Puma/jpg/puma-right.jpg';
const pumaHeroPoster = null;
const pumaHeroMobilePoster = null;
const pumaLeftPoster = null;
const pumaRightPoster = null;

// Base64 encoded placeholder image
const PLACEHOLDER_IMAGE = 'data:image/webp;base64,UklGRkIEAABXRUJQVlA4WAoAAAAwAAAALwAALwAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZBTFBILgEAAA2AUG1b3earg99BmYLgoNRBqqBUAZsCQMESBRcFjYMlDqiCUQc46L2B/1RAREwAllNdCUkExBhOU0RhMkripRCyUqmdYgEyGoulUZOPuaxGXm17n0Uckd/tt3HZ/hslxdGPS+wXylIX/Ht2heLu4t+pJRi6/+GVsGDZNPHFH3hSt3tmwVXW7kFoNjBDAmDBl3QDCMUIZkhQ4Ey6gWGFzSyIlwoKzGvJTVbchOBWsSN8OiT6cDFIbuc1s1OQzMJYM5tSUKwCMG9YtUCjidMEpMEw6gGg0cTHP6TBsPF46mrJJPbPsOuIRdrhZWx/WRzwZn+2DDzeditbzF/egzt1VCT9YPHoj6JAOCBj3GqbK7Uj8rrB7XOktkf26GZl5IJp7lE0Tm1SshICSCmcw4jlVlA4IB4BAABQBwCdASowADAAPlEmj0YjoiEhI4gAcAoJaQAM5OugOeszBPKv/D9T/qgegAogaXNhUfj4ry3gFfDutS6nqSTZ3AQAAP753YJSJ1BzQNHs+lIg/f9Y1gyNXgwO4teAsX8B4785pzJ/3PtUvyIB3AxnzZ5Y8yej//HPJN9X+xtoJJ5FS/2k90bVhIVAI2LjotbXLTAHo30jCrKrcCcreF9e9vJZgQKtvrIuzhR56f9PU1x3lWpcX97UqEf02mv5Ko/bpkYSWO9ew4Lx52U4ENiQCygY10mnxp+mVziDqrOjDLPKzxh3waTtZvkz/UktS2Fdcv2xrhYMJSrdDNsK0bupoBVtAE76EueolKt0Mv7UhNCuM3OyPplqrPbpAAAA';


const LogoSVG = () => (
  <svg width="100%" height="100%" viewBox="0 0 1260 208" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMinYMin meet">
    <path d="M1021.53 55.9785C1064.39 55.9785 1092.63 76.2537 1096.34 117.814V118.319H1060.17V117.814C1057.19 95.5298 1044.06 85.2686 1022.02 85.2686C996.754 85.2686 980.889 101.289 980.889 131.331V133.834C980.889 161.867 995.51 177.641 1021.52 177.641C1044.56 177.641 1057.19 166.874 1060.41 144.601V144.354H1096.58V144.858C1093.36 187.16 1065.37 207.694 1021.27 207.694C971.235 207.694 945.227 181.154 945.227 134.34V131.331C945.227 83.0121 977.178 55.9787 1021.53 55.9785ZM864.717 55.9873C912.533 55.9874 931.852 74.2641 931.852 108.056V203.684H903.856L900.39 173.642C890.236 193.164 869.916 207.691 837.965 207.691C805.759 207.691 788.672 192.918 788.671 168.635C788.671 152.368 795.605 140.344 807.992 133.092C820.623 125.581 831.522 123.324 862.24 119.574C888.747 116.566 898.657 113.321 898.657 102.05C898.657 90.2844 890.48 82.5273 866.706 82.5273C840.698 82.5274 829.788 92.541 828.555 110.56H793.126C795.848 76.7677 821.123 55.9873 864.717 55.9873ZM428.005 55.9863C471.11 55.9865 491.918 73.511 497.118 103.295H461.445C458.967 89.0261 447.825 83.0196 427.505 83.0195C405.453 83.0195 398.764 90.5302 398.764 100.039C398.764 112.31 414.374 114.308 440.381 117.316C473.577 120.819 499.839 127.331 499.839 159.124C499.839 187.157 478.043 207.69 433.449 207.69C386.877 207.69 363.591 189.918 358.88 156.115H396.532C399.998 172.641 411.896 179.142 434.437 179.142C457.223 179.142 465.656 172.136 465.656 161.123C465.656 148.605 449.802 146.607 424.039 144.104C392.332 140.601 365.08 133.842 365.08 102.296C365.08 75.5093 385.889 55.9863 428.005 55.9863ZM1185.43 55.9863C1236.46 55.9864 1260 90.2832 1260 129.329V144.598H1142.33C1145.3 167.129 1159.67 179.389 1185.68 179.389C1204.51 179.389 1215.41 172.877 1220.85 161.111H1258.01C1248.1 191.423 1223.08 207.69 1183.94 207.69C1132.17 207.69 1108.39 179.152 1108.39 134.841V132.091C1108.39 86.7804 1137.37 55.9864 1185.43 55.9863ZM346.25 203.698H311.321V59.752H346.25V203.698ZM651.5 11.624C702.782 11.624 726.069 35.4007 726.069 72.7041C726.069 110.748 702.283 134.277 653.234 134.03H614.094V203.676H580.155V11.624H651.5ZM774.631 203.676H740.192V11.624H774.631V203.676ZM140.215 41.9111H86.4556V203.675H51.5269V41.9111H0.000488281V11.623H140.215V41.9111ZM189.003 85.7812C198.169 67.7639 215.011 55.9883 239.296 55.9883C275.714 55.9883 294.544 79.012 294.544 116.315V203.675H259.861V126.07C259.861 102.036 251.195 85.5234 226.42 85.5234C201.646 85.5235 189.014 103.294 189.014 130.584V203.675H156.052V11.623H189.003V85.7812ZM899.157 131.599C893.457 136.1 883.303 138.862 868.683 140.86C849.364 143.364 841.187 145.362 834.499 149.37C828.311 153.378 825.834 157.386 825.833 164.144C825.834 175.157 833.266 181.422 849.619 181.422C879.337 181.411 899.157 158.879 899.157 137.852V131.599ZM1185.92 83.2773C1161.4 83.2775 1146.29 95.7846 1142.57 117.822H1225.8C1223.08 95.7958 1210.19 83.2773 1185.92 83.2773ZM614.094 104.495H652.49C678.497 104.495 691.628 93.9766 691.628 72.7041C691.628 52.1721 678.497 41.1592 651.5 41.1592H614.094V104.495ZM329.167 0C344.031 2.85204e-07 351.953 5.75966 351.953 22.2852C351.952 38.3051 344.275 44.8164 329.167 44.8164C312.813 44.8052 306.626 39.0573 306.625 22.2852C306.625 5.75966 314.557 0 329.167 0Z" fill="black"/>
  </svg>
);

const LogoCroppedSVG = () => (
  <svg width="100%" height="100%" viewBox="0 0 1280 140" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMinYMin meet">
    <path d="M142.44 42.5781H87.8271V140H52.3447V42.5781H0V11.8076H142.44V42.5781ZM192.003 87.1475C201.314 68.8429 218.424 56.8789 243.095 56.8789C280.09 56.8789 299.22 80.2703 299.22 118.168V140H263.985V128.079C263.985 103.662 255.182 86.885 230.015 86.8848C204.847 86.8848 192.015 104.939 192.015 132.663V140H158.529V11.8076H192.003V87.1475ZM351.746 140H316.263V60.7012H351.746V140ZM434.799 56.876C478.588 56.8761 499.727 74.6788 505.009 104.936H468.77C466.253 90.4402 454.933 84.338 434.291 84.3379C411.888 84.3379 405.094 91.9681 405.094 101.628C405.094 114.093 420.951 116.123 447.371 119.18C471.614 121.738 492.217 125.876 501.885 140H398.126C381.899 134.335 370.875 124.142 370.875 103.92C370.875 76.7084 392.014 56.876 434.799 56.876ZM661.842 11.8076C713.938 11.8076 737.594 35.9629 737.594 73.8604C737.594 112.511 713.43 136.415 663.603 136.164H623.842V140H589.363V11.8076H661.842ZM786.928 140H751.94V11.8076H786.928V140ZM878.442 56.875C927.017 56.875 946.643 75.4425 946.644 109.771V140H913.429V133.687C910.105 136.311 905.291 138.352 898.983 140H814.17C816.173 138.224 818.391 136.623 820.816 135.203C833.649 127.573 844.72 125.281 875.926 121.472C902.854 118.415 912.921 115.119 912.921 103.669C912.921 91.717 904.614 83.836 880.463 83.8359C854.043 83.836 842.96 94.0093 841.707 112.313H805.716C808.481 77.9856 834.157 56.8751 878.442 56.875ZM1037.74 56.8672C1081.28 56.8673 1109.97 77.4646 1113.74 119.685V120.198H1077V119.685C1073.97 97.0465 1060.63 86.6221 1038.24 86.6221C1012.58 86.6223 996.459 102.897 996.459 133.416V135.959C996.459 137.335 996.494 138.682 996.563 140H960.282C960.249 138.837 960.231 137.661 960.231 136.473V133.416C960.232 84.3303 992.69 56.8673 1037.74 56.8672ZM1204.25 56.875C1256.08 56.875 1280 91.7173 1280 131.383V140H1126.02C1125.99 139.002 1125.98 137.996 1125.98 136.982V134.188C1125.98 88.1594 1155.43 56.8753 1204.25 56.875ZM1204.75 84.6006C1179.84 84.6007 1164.49 97.3053 1160.71 119.692H1245.26C1242.5 97.3167 1229.4 84.6006 1204.75 84.6006ZM623.842 106.158H662.847C689.267 106.158 702.606 95.4721 702.606 73.8604C702.606 53.0015 689.266 41.8135 661.842 41.8135H623.842V106.158ZM334.392 0C349.492 0.000118588 357.539 5.85105 357.539 22.6387C357.539 38.9129 349.74 45.5272 334.392 45.5273C317.779 45.5159 311.492 39.6772 311.492 22.6387C311.492 5.85088 319.551 0 334.392 0Z" fill="black"/>
  </svg>
);

// Hook for scroll animations
function useScrollAnimation() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return [ref, isVisible];
}

// Video component with lazy loading, responsive loading, and image fallback
function Video({ 
  src, 
  webmSrc, 
  poster, 
  aspectRatio, 
  style = {}, 
  className = '',
  onMouseEnter,
  onMouseLeave,
  loadImmediately = false,
  ...props 
}) {
  const [shouldLoad, setShouldLoad] = useState(loadImmediately);
  const [isInView, setIsInView] = useState(false);
  const videoRef = useRef(null);
  const containerRef = useRef(null);

  // Log video src when component renders with src
  useEffect(() => {
    if (shouldLoad && src) {
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/be8946b0-485c-4360-8e03-bf7ad43606f6',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'AgencyHomepage.tsx:108',message:'Video component rendered with src',data:{src:src,shouldLoad:shouldLoad,webmSrc:webmSrc},timestamp:Date.now(),sessionId:'debug-session',runId:'initial',hypothesisId:'A,B,C'})}).catch(()=>{});
      // #endregion
    }
  }, [shouldLoad, src, webmSrc]);

  // Lazy load video when it enters viewport (unless loadImmediately is true)
  useEffect(() => {
    if (loadImmediately) {
      setShouldLoad(true);
      return;
    }

    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          // Small delay to ensure smooth loading
          setTimeout(() => {
            setShouldLoad(true);
          }, 100);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '50px'
      }
    );

    observer.observe(containerRef.current);

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, [loadImmediately]);

  // Handle video load error - log for debugging
  const handleError = (e) => {
    console.error('Video load error:', e, 'Source:', src);
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/be8946b0-485c-4360-8e03-bf7ad43606f6',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'AgencyHomepage.tsx:143',message:'Video load error',data:{src:src,errorType:e.type,errorCode:videoRef.current?.error?.code,videoNetworkState:videoRef.current?.networkState,videoReadyState:videoRef.current?.readyState},timestamp:Date.now(),sessionId:'debug-session',runId:'initial',hypothesisId:'A,B,C,D,E'})}).catch(()=>{});
    // #endregion
    if (videoRef.current) {
      // Don't hide on error, just log it
      console.error('Video element:', videoRef.current);
    }
  };

  // Handle video load success
  const handleLoadedData = () => {
    console.log('Video loaded successfully:', src);
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/be8946b0-485c-4360-8e03-bf7ad43606f6',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'AgencyHomepage.tsx:154',message:'Video loaded successfully',data:{src:src,videoSrc:videoRef.current?.src,videoCurrentSrc:videoRef.current?.currentSrc},timestamp:Date.now(),sessionId:'debug-session',runId:'initial',hypothesisId:'A,B,C'})}).catch(()=>{});
    // #endregion
    if (videoRef.current) {
      // Ensure video plays
      videoRef.current.play().catch(err => {
        console.error('Video play error:', err);
      });
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        position: 'relative',
        aspectRatio: aspectRatio,
        borderRadius: '5px',
        overflow: 'hidden',
        backgroundColor: 'black',
        ...style,
      }}
      className={className}
    >
      {/* Poster image fallback */}
      {poster && (
        <img
          src={poster}
          alt=""
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: shouldLoad ? 'none' : 'block',
          }}
        />
      )}
      
      {/* Video element */}
      {shouldLoad && src && (
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload={loadImmediately ? "auto" : "metadata"}
          onError={handleError}
          onLoadedData={handleLoadedData}
          onCanPlay={() => {
            if (videoRef.current) {
              videoRef.current.play().catch(err => {
                console.error('Video autoplay failed:', err);
              });
            }
          }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 1,
          }}
          {...props}
        >
          {webmSrc && <source src={webmSrc} type="video/webm" />}
          <source src={src} type="video/mp4" />
          {/* Fallback text if video fails */}
          Your browser does not support the video tag.
        </video>
      )}
    </div>
  );
}

export default function AgencyHomepage() {
  const [activeTab, setActiveTab] = useState('work');
  const [contactDropdownOpen, setContactDropdownOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHoveringProject, setIsHoveringProject] = useState(false);
  const [hoveredProject, setHoveredProject] = useState('');
  const [isHoveringClickable, setIsHoveringClickable] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isNavCompact, setIsNavCompact] = useState(false);
  const [hoveredNavTab, setHoveredNavTab] = useState(null);
  const [navBottomPosition, setNavBottomPosition] = useState(20);
  const projectsRef = useRef(null);
  const navRef = useRef(null);
  const contactRef = useRef(null);
  const mobileNavRef = useRef(null);
  const footerRef = useRef(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const handleMouseMove = (e) => {
      requestAnimationFrame(() => {
        setCursorPos({ x: e.clientX, y: e.clientY });
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isMobile]);

  // Scroll listener for nav width adjustment (Desktop Work page only)
  useEffect(() => {
    if (isMobile || activeTab !== 'work') {
      setIsNavCompact(false);
      return;
    }

    const handleScroll = () => {
      if (projectsRef.current && navRef.current) {
        const projectsTop = projectsRef.current.getBoundingClientRect().top;
        const navHeight = navRef.current.getBoundingClientRect().height;
        setIsNavCompact(projectsTop <= navHeight);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial position

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobile, activeTab]);

  // Scroll listener for mobile nav position (scroll-linked movement)
  // Nav moves up when logo comes into view, pushed by the logo
  useEffect(() => {
    if (!isMobile) {
      setNavBottomPosition(20);
      return;
    }

    let rafId = null;

    const handleScroll = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }

      rafId = requestAnimationFrame(() => {
        if (!footerRef.current) {
          setNavBottomPosition(20);
          return;
        }

        const footerRect = footerRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const documentHeight = Math.max(
          document.body.scrollHeight,
          document.body.offsetHeight,
          document.documentElement.clientHeight,
          document.documentElement.scrollHeight,
          document.documentElement.offsetHeight
        );
        
        // Calculate how close we are to the bottom of the document
        // The logo is 120px tall (LogoCroppedSVG viewBox height = 140, but typically renders smaller)
        const maxScroll = documentHeight - windowHeight;
        const distanceFromBottom = maxScroll - scrollTop;
        
        // Logo height - approximate height of the cropped logo
        const logoHeight = 120;
        const maxMovement = 140; // 20px to 160px
        
        let newPosition = 20; // Default position at bottom
        
        // Start moving nav when we're within logoHeight pixels of the bottom
        // Progress: 0 when far from bottom, 1 when at bottom (distanceFromBottom = 0)
        if (distanceFromBottom <= logoHeight && distanceFromBottom >= 0) {
          const progress = 1 - (distanceFromBottom / logoHeight);
          // Map progress to nav position (20px to 160px)
          // When at bottom (progress = 1), nav at 160px
          newPosition = 20 + (progress * maxMovement);
        } else if (distanceFromBottom < 0) {
          // At or past bottom (shouldn't happen, but handle edge case)
          newPosition = 160;
        }
        
        setNavBottomPosition(newPosition);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initial position

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [isMobile, activeTab]);

  // Click outside handler to close Contact dropdown (Desktop only)
  useEffect(() => {
    if (isMobile || !contactDropdownOpen) return;

    const handleClickOutside = (event) => {
      if (contactRef.current && !contactRef.current.contains(event.target)) {
        setContactDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobile, contactDropdownOpen]);

  const handleTabClick = (tab) => {
    if (tab === 'contact') {
      setContactDropdownOpen(!contactDropdownOpen);
    } else {
      if (tab !== activeTab) {
        setIsTransitioning(true);
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => {
          setActiveTab(tab);
          setIsTransitioning(false);
        }, 300);
      }
      setContactDropdownOpen(false);
    }
  };

  return (
    <div style={{
      backgroundColor: '#ffffff',
      minHeight: '100vh',
      width: '100%',
      overflowX: 'hidden',
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
      fontStyle: 'normal',
      paddingBottom: isMobile ? '0' : '0',
      cursor: isMobile ? 'auto' : (isHoveringProject ? 'none' : 'auto'),
    }}>
      {/* Custom Cursor */}
      {!isMobile && isHoveringProject && (
        <div style={{
          position: 'fixed',
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
          width: 'auto',
          height: '32px',
          backgroundColor: 'rgba(239, 237, 233, 0.6)',
          border: 'none',
          borderRadius: '16px',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          zIndex: 9999,
          transition: 'none',
          backdropFilter: 'blur(20px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 24px',
          whiteSpace: 'nowrap',
        }}>
          <span style={{
            fontSize: '14px',
            fontWeight: '400',
            color: 'black',
            letterSpacing: '-0.1px',
          }}>
            {hoveredProject}
          </span>
        </div>
      )}
      {/* Desktop Navigation */}
      {!isMobile && (
        <nav 
          ref={navRef}
          style={{
            position: 'fixed',
            top: '0',
            left: '0',
            right: '0',
            padding: isNavCompact ? '10px 20px' : '10px',
            display: 'flex',
            gap: '5px',
            alignItems: 'flex-start',
            zIndex: 100,
            transition: 'padding 0.3s ease',
          }}>
          {/* Work Tab - 25% when inactive, 50% when active */}
          <button
            onMouseEnter={() => {
              setIsHoveringClickable(true);
              setHoveredNavTab('work');
            }}
            onMouseLeave={() => {
              setIsHoveringClickable(false);
              setHoveredNavTab(null);
            }}
            onClick={() => handleTabClick('work')}
            style={{
              font: 'inherit',
              width: activeTab === 'work' ? '50%' : '25%',
              backgroundColor: hoveredNavTab === 'work' ? 'rgba(204, 202, 198, 0.4)' : 'rgba(239, 237, 233, 0.6)',
              backdropFilter: 'blur(20px)',
              border: 'none',
              borderRadius: '5px',
              padding: '5px 10px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              textAlign: 'left',
              height: '30px',
              display: 'flex',
              alignItems: 'center',
              alignSelf: 'flex-start',
            }}
          >
            <span style={{
              fontSize: '14px',
              fontWeight: '400',
              color: activeTab === 'work' ? 'black' : 'rgba(0, 0, 0, 0.6)',
              letterSpacing: '-0.1px',
            }}>
              Work
            </span>
          </button>

          {/* About Tab - 25% when inactive, 50% when active */}
          <button
            onMouseEnter={() => {
              setIsHoveringClickable(true);
              setHoveredNavTab('about');
            }}
            onMouseLeave={() => {
              setIsHoveringClickable(false);
              setHoveredNavTab(null);
            }}
            onClick={() => handleTabClick('about')}
            style={{
              font: 'inherit',
              width: activeTab === 'about' ? '50%' : '25%',
              backgroundColor: hoveredNavTab === 'about' ? 'rgba(204, 202, 198, 0.4)' : 'rgba(239, 237, 233, 0.6)',
              backdropFilter: 'blur(20px)',
              border: 'none',
              borderRadius: '5px',
              padding: '5px 10px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              textAlign: 'left',
              height: '30px',
              display: 'flex',
              alignItems: 'center',
              alignSelf: 'flex-start',
            }}
          >
            <span style={{
              fontSize: '14px',
              fontWeight: '400',
              color: activeTab === 'about' ? 'black' : 'rgba(0, 0, 0, 0.6)',
              letterSpacing: '-0.1px',
            }}>
              About
            </span>
          </button>

          {/* Contact Tab - ALWAYS 25% */}
          <div 
            ref={contactRef}
            onMouseEnter={() => setIsHoveringClickable(true)}
            onMouseLeave={() => setIsHoveringClickable(false)}
            style={{
              width: '25%',
              display: 'flex',
              flexDirection: 'column',
              alignSelf: 'flex-start',
            }}
          >
            <button
              onMouseEnter={() => {
                setIsHoveringClickable(true);
                setHoveredNavTab('contact');
              }}
              onMouseLeave={() => {
                setIsHoveringClickable(false);
                setHoveredNavTab(null);
              }}
              onClick={() => handleTabClick('contact')}
              style={{
                font: 'inherit',
                width: '100%',
                backgroundColor: hoveredNavTab === 'contact' ? 'rgba(204, 202, 198, 0.4)' : 'rgba(239, 237, 233, 0.6)',
                backdropFilter: 'blur(20px)',
                border: 'none',
                borderRadius: '5px',
                padding: '5px 10px',
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                justifyContent: 'flex-start',
                transition: 'all 0.3s ease',
                overflow: 'hidden',
                minHeight: '30px',
                alignSelf: 'flex-start',
              }}
            >
              <span style={{
                fontSize: '14px',
                fontWeight: '400',
                color: 'rgba(0, 0, 0, 0.6)',
                letterSpacing: '-0.1px',
                lineHeight: '1.4',
              }}>
                Contact
              </span>
              
              {/* Contact Email Links - Expand inline */}
              <div style={{
                maxHeight: contactDropdownOpen ? '100px' : '0',
                opacity: contactDropdownOpen ? 1 : 0,
                overflow: 'hidden',
                transition: 'max-height 0.3s ease, opacity 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                paddingTop: contactDropdownOpen ? '5px' : '0',
                width: '100%',
              }}>
                <a 
                  onMouseEnter={() => setIsHoveringClickable(true)}
                  onMouseLeave={() => setIsHoveringClickable(false)}
                  href="mailto:hello@thisplace.com" 
                  style={{
                    display: 'block',
                    fontSize: '14px',
                    fontWeight: '400',
                    letterSpacing: '-0.1px',
                    color: 'rgba(0, 0, 0, 0.6)',
                    textDecoration: 'none',
                    marginBottom: '5px',
                    cursor: 'pointer',
                    lineHeight: '1.4',
                  }}
                >
                  hello@thisplace.com
                </a>
                <a 
                  onMouseEnter={() => setIsHoveringClickable(true)}
                  onMouseLeave={() => setIsHoveringClickable(false)}
                  href="mailto:careers@thisplace.com" 
                  style={{
                    display: 'block',
                    fontSize: '14px',
                    fontWeight: '400',
                    letterSpacing: '-0.1px',
                    color: 'rgba(0, 0, 0, 0.6)',
                    textDecoration: 'none',
                    cursor: 'pointer',
                    lineHeight: '1.4',
                  }}
                >
                  careers@thisplace.com
                </a>
              </div>
            </button>
          </div>
        </nav>
      )}

      {/* Mobile Bottom Navigation */}
      {isMobile && (
        <>
          {/* Contact Dropdown for Mobile - Above Nav */}
          {contactDropdownOpen && (
            <div style={{
              position: 'fixed',
              bottom: '80px',
              left: '20px',
              right: '20px',
              backgroundColor: 'rgba(239, 237, 233, 0.6)',
              backdropFilter: 'blur(20px)',
              borderRadius: '5px',
              padding: '15px',
              zIndex: 999,
            }}>
              <a href="mailto:hello@thisplace.com" style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '400',
                letterSpacing: '-0.1px',
                color: 'rgba(0, 0, 0, 0.6)',
                textDecoration: 'none',
                marginBottom: '5px',
              }}>
                hello@thisplace.com
              </a>
              <a href="mailto:careers@thisplace.com" style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '400',
                letterSpacing: '-0.1px',
                color: 'rgba(0, 0, 0, 0.6)',
                textDecoration: 'none',
              }}>
                careers@thisplace.com
              </a>
            </div>
          )}

          <nav 
            ref={mobileNavRef}
            style={{
              position: 'fixed',
              bottom: `${navBottomPosition}px`,
              left: '20px',
              right: '20px',
              display: 'flex',
              gap: '5px',
              zIndex: 1000,
            }}>
            <button
              onClick={() => handleTabClick('work')}
              style={{
                font: 'inherit',
                flex: 1,
                backgroundColor: 'rgba(239, 237, 233, 0.6)',
                backdropFilter: 'blur(20px)',
                border: 'none',
                borderRadius: '5px',
                padding: '12px 10px',
                cursor: 'pointer',
                textAlign: 'center',
              }}
            >
              <span style={{
                fontSize: '14px',
                fontWeight: '400',
                color: activeTab === 'work' ? 'black' : 'rgba(0, 0, 0, 0.6)',
                letterSpacing: '-0.1px',
              }}>
                Work
              </span>
            </button>

            <button
              onClick={() => handleTabClick('about')}
              style={{
                font: 'inherit',
                flex: 1,
                backgroundColor: 'rgba(239, 237, 233, 0.6)',
                backdropFilter: 'blur(20px)',
                border: 'none',
                borderRadius: '5px',
                padding: '12px 10px',
                cursor: 'pointer',
                textAlign: 'center',
              }}
            >
              <span style={{
                fontSize: '14px',
                fontWeight: '400',
                color: activeTab === 'about' ? 'black' : 'rgba(0, 0, 0, 0.6)',
                letterSpacing: '-0.1px',
              }}>
                About
              </span>
            </button>

            <button
              onClick={() => handleTabClick('contact')}
              style={{
                font: 'inherit',
                flex: 1,
                backgroundColor: 'rgba(239, 237, 233, 0.6)',
                backdropFilter: 'blur(20px)',
                border: 'none',
                borderRadius: '5px',
                padding: '12px 10px',
                cursor: 'pointer',
                textAlign: 'center',
              }}
            >
              <span style={{
                fontSize: '14px',
                fontWeight: '400',
                color: 'rgba(0, 0, 0, 0.6)',
                letterSpacing: '-0.1px',
              }}>
                Contact
              </span>
            </button>
          </nav>
        </>
      )}

      {/* Main Content with Transition */}
      <main style={{ 
        padding: isMobile ? '0 10px 0 10px' : '50px 10px 0 10px',
        paddingBottom: isMobile ? '80px' : undefined, // Spacing above nav (112px - 32px = 80px per Figma)
        opacity: isTransitioning ? 0 : 1,
        transform: isTransitioning ? 'translateY(20px)' : 'translateY(0)',
        transition: 'opacity 0.3s ease, transform 0.3s ease',
      }}>
        {activeTab === 'work' && <WorkContent isMobile={isMobile} onProjectHover={setIsHoveringProject} setHoveredProject={setHoveredProject} projectsRef={projectsRef} />}
        {activeTab === 'about' && <AboutContent isMobile={isMobile} />}
      </main>

      {/* Footer */}
      <Footer isMobile={isMobile} footerRef={footerRef} />
    </div>
  );
}

function WorkContent({ isMobile, onProjectHover, setHoveredProject, projectsRef }) {
  const [heroRef, heroVisible] = useScrollAnimation();
  const [googleRef, googleVisible] = useScrollAnimation();
  const [pumaRef, pumaVisible] = useScrollAnimation();
  const [firstHeroImageVisible, setFirstHeroImageVisible] = useState(false);

  // Animate first hero image immediately on mount
  useEffect(() => {
    // Small delay to ensure smooth animation
    const timer = setTimeout(() => {
      setFirstHeroImageVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleProjectsAreaEnter = () => {
    if (!isMobile) {
      onProjectHover(true);
    }
  };

  const handleProjectsAreaLeave = () => {
    if (!isMobile) {
      onProjectHover(false);
      setHoveredProject('');
    }
  };

  const handleProjectNameEnter = (projectName) => {
    if (!isMobile) {
      setHoveredProject(projectName);
    }
  };

  const handleProjectNameLeave = () => {
    if (!isMobile) {
      setHoveredProject('');
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section 
        ref={heroRef}
        style={{
          height: isMobile ? '300px' : '600px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          marginBottom: '10px',
          opacity: heroVisible ? 1 : 0,
          transform: heroVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}
      >
        <p style={{
          fontSize: '14px',
          color: '#777',
          fontWeight: '400',
          letterSpacing: '-0.1px',
          margin: 0,
          paddingTop: isMobile ? '10px' : 0,
        }}>
          A strategy and design company<br />
          built to move brands forward.
        </p>

        <div style={{
          width: '100%',
          display: 'flex',
          alignItems: 'flex-end',
        }}>
          <LogoSVG />
        </div>
      </section>

      {/* Projects Wrapper for cursor hover tracking */}
      <div 
        onMouseEnter={handleProjectsAreaEnter}
        onMouseLeave={handleProjectsAreaLeave}
      >
        {/* Showcase Grid - Google */}
        <section 
          ref={(el) => {
            googleRef.current = el;
            if (projectsRef) {
              projectsRef.current = el;
            }
          }}
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
            gap: '10px',
          }}
        >
          {/* Full Width - First Hero Video */}
          <Video
            src={isMobile ? googleHeroVideoMobile : googleHeroVideo}
            webmSrc={isMobile ? googleHeroVideoMobileWebm : googleHeroVideoWebm}
            poster={isMobile ? googleHeroMobilePoster : googleHeroPoster}
            aspectRatio={isMobile ? "625 / 710" : "1260 / 710"}
            onMouseEnter={() => handleProjectNameEnter('Google Gemini')}
            onMouseLeave={handleProjectNameLeave}
            style={{
              gridColumn: isMobile ? '1' : '1 / -1',
              opacity: firstHeroImageVisible ? 1 : 0,
              transform: firstHeroImageVisible ? 'translateY(0)' : 'translateY(40px)',
              transition: 'opacity 0.8s ease, transform 0.8s ease',
            }}
          />

          {/* Split Left */}
          <Video
            src={googleLeftVideo}
            webmSrc={googleLeftVideoWebm}
            poster={googleLeftPoster}
            aspectRatio="625 / 710"
            onMouseEnter={() => handleProjectNameEnter('Google Gemini')}
            onMouseLeave={handleProjectNameLeave}
            style={{
              opacity: googleVisible ? 1 : 0,
              transform: googleVisible ? 'translateY(0)' : 'translateY(40px)',
              transition: 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s',
            }}
          />

          {/* Split Right */}
          <Video
            src={googleRightVideo}
            webmSrc={googleRightVideoWebm}
            poster={googleRightPoster}
            aspectRatio="625 / 710"
            onMouseEnter={() => handleProjectNameEnter('Google Gemini')}
            onMouseLeave={handleProjectNameLeave}
            style={{
              opacity: googleVisible ? 1 : 0,
              transform: googleVisible ? 'translateY(0)' : 'translateY(40px)',
              transition: 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s',
            }}
          />
        </section>

        {/* Second Showcase Grid - Puma */}
        <section 
          ref={pumaRef}
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
            gap: '10px',
            marginTop: '10px',
            opacity: pumaVisible ? 1 : 0,
            transform: pumaVisible ? 'translateY(0)' : 'translateY(40px)',
            transition: 'opacity 0.8s ease 0.4s, transform 0.8s ease 0.4s',
          }}
        >
          {/* Full Width - Hero Video */}
          <Video
            src={isMobile ? pumaHeroVideoMobile : pumaHeroVideo}
            webmSrc={isMobile ? pumaHeroVideoMobileWebm : pumaHeroVideoWebm}
            poster={isMobile ? pumaHeroMobilePoster : pumaHeroPoster}
            aspectRatio={isMobile ? "625 / 516" : "1260 / 710"}
            onMouseEnter={() => handleProjectNameEnter('Puma')}
            onMouseLeave={handleProjectNameLeave}
            style={{
              gridColumn: isMobile ? '1' : '1 / -1',
              backgroundColor: '#1F1F24',
            }}
          />

          {/* Split Left */}
          <Video
            src={pumaLeftVideo}
            webmSrc={pumaLeftVideoWebm}
            poster={pumaLeftPoster}
            aspectRatio="625 / 516"
            onMouseEnter={() => handleProjectNameEnter('Puma')}
            onMouseLeave={handleProjectNameLeave}
            style={{
              backgroundColor: '#1F1F24',
            }}
          />

          {/* Split Right */}
          <Video
            src={pumaRightVideo}
            webmSrc={pumaRightVideoWebm}
            poster={pumaRightPoster}
            aspectRatio="625 / 516"
            onMouseEnter={() => handleProjectNameEnter('Puma')}
            onMouseLeave={handleProjectNameLeave}
            style={{
              backgroundColor: '#1F1F24',
            }}
          />
        </section>
      </div>
    </>
  );
}

function AboutContent({ isMobile }) {
  const [heroRef, heroVisible] = useScrollAnimation();
  const [partnersRef, partnersVisible] = useScrollAnimation();
  const [servicesRef, servicesVisible] = useScrollAnimation();
  const [teamRef, teamVisible] = useScrollAnimation();
  const [hoveredMember, setHoveredMember] = useState(null);

  // Partner logos in order
  const partnerLogos = [
    { logo: googleLogo, name: 'Google' },
    { logo: olympicsLogo, name: 'Olympics' },
    { logo: tmobileLogo, name: 'T-Mobile' },
    { logo: nikeLogo, name: 'Nike' },
    { logo: cocaColaLogo, name: 'Coca Cola' },
    { logo: woolworthsLogo, name: 'Woolworths Group' },
  ];

  // Team member data with real names from Figma and placeholder departments
  const teamMembers = [
    { id: 0, name: 'Ben Aldred', department: 'Strategy' },
    { id: 1, name: 'Aman Paul', department: 'Design' },
    { id: 2, name: 'Max Brenner', department: 'Creative' },
    { id: 3, name: 'Marissa Meier', department: 'Production' },
    { id: 4, name: 'Erin McAuliffe', department: 'Strategy' },
    { id: 5, name: 'Alex Wood', department: 'Design' },
    { id: 6, name: 'Sophie King', department: 'Creative' },
    { id: 7, name: 'James Stump', department: 'Development' },
    { id: 8, name: 'Nardos Berhane', department: 'Design' },
    { id: 9, name: 'Sam Becker-Miyadai', department: 'Strategy' },
    { id: 10, name: 'Cat Burrell', department: 'Production' },
    { id: 11, name: 'Natalie McBride', department: 'Creative' },
    { id: 12, name: 'Charles Wang', department: 'Design' },
    { id: 13, name: 'Tori Jefferson', department: 'Strategy' },
    { id: 14, name: 'Yenti Pavri', department: 'Development' },
    { id: 15, name: 'Nick Kwok', department: 'Design' },
    { id: 16, name: 'Kyrstin Rodriguez', department: 'Production' },
    { id: 17, name: 'Eric Burger', department: 'Creative' },
    { id: 18, name: 'Harry Bibracher-Newell', department: 'Strategy' },
    { id: 19, name: 'Jannat Poddar', department: 'Design' },
    { id: 20, name: 'Elliott Holman', department: 'Development' },
    { id: 21, name: 'Callum Gill', department: 'Creative' },
    { id: 22, name: 'Sean O\'Brien', department: 'Production' },
    { id: 23, name: 'Jake Souter', department: 'Design' },
    { id: 24, name: 'Sadie Evans', department: 'Strategy' },
    { id: 25, name: 'Cass Morgan', department: 'Creative' },
    { id: 26, name: 'Mackenzie Conrad', department: 'Design' },
    { id: 27, name: 'Lynette Webb', department: 'Production' },
  ];

  const handleMemberHover = (member) => {
    setHoveredMember(member);
  };

  const handleMemberLeave = () => {
    setHoveredMember(null);
  };

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)',
      gap: '10px',
      paddingBottom: '40px',
    }}>
      {/* Introduction Section */}
      <section 
        id="introduction"
        ref={heroRef}
        style={{
          gridColumn: isMobile ? '1' : '2 / 5',
          display: 'flex',
          flexDirection: 'column',
          gap: '40px',
          opacity: heroVisible ? 1 : 0,
          transform: heroVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}
      >
        <p style={{
          fontSize: '14px',
          color: '#777',
          fontWeight: '400',
          letterSpacing: '-0.1px',
          lineHeight: '1.4',
          margin: 0,
          maxWidth: '320px',
          paddingTop: isMobile ? '10px' : 0,
        }}>
          Small team. Smart moves. Big impact. We work alongside your team, make the thinking tangible, and build foundations that others can scale.
        </p>

        {/* Hero Video/Image */}
        <Video
          src={aboutHeroVideo}
          aspectRatio={isMobile ? '625 / 710' : '945 / 533'}
          loadImmediately={true}
          style={{
            width: '100%',
          }}
        />
      </section>

      {/* Partners Section */}
      <section 
        id="partners"
        ref={partnersRef}
        style={{
          gridColumn: isMobile ? '1' : '2 / 5',
          marginTop: '100px',
          paddingTop: '40px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          opacity: partnersVisible ? 1 : 0,
          transform: partnersVisible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s',
        }}
      >
        <p style={{
          fontSize: '14px',
          color: '#777',
          fontWeight: '400',
          letterSpacing: '-0.1px',
          lineHeight: '1.4',
          margin: 0,
        }}>
          We're proud to partner with the best.
        </p>
        
        {/* Client Logos - Horizontal Row */}
        <div style={{
          display: 'flex',
          columnGap: '80px',
          rowGap: '0px',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
        }}>
          {partnerLogos.map((partner, i) => (
            <div 
              key={i} 
              style={{
                height: '114px',
                width: 'auto',
                backgroundColor: 'white',
                borderRadius: '5px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
                opacity: partnersVisible ? 1 : 0,
                transform: partnersVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: `opacity 0.6s ease ${0.3 + i * 0.05}s, transform 0.6s ease ${0.3 + i * 0.05}s`,
                overflow: 'hidden',
              }}
            >
              <img 
                src={partner.logo}
                alt={`${partner.name} logo`}
                style={{
                  height: '100%',
                  width: 'auto',
                  objectFit: 'contain',
                  display: 'block',
                }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section 
        id="services"
        ref={servicesRef}
        style={{
          gridColumn: isMobile ? '1' : '2 / 5',
          marginTop: '100px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          opacity: servicesVisible ? 1 : 0,
          transform: servicesVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}
      >
        <p style={{
          fontSize: '14px',
          color: '#777',
          fontWeight: '400',
          letterSpacing: '-0.1px',
          lineHeight: '1.4',
          margin: 0,
          maxWidth: '469px',
        }}>
          We work where the future is still being figured out: new products, new positions, new possibilities. We bring clarity to the ambition, craft to the execution, and momentum to everything that follows.
        </p>

        {/* Services Columns */}
        <div style={{
          display: 'flex',
          gap: '24px',
          marginTop: '24px',
        }}>
          {/* A partner to plan your future Column */}
          <div style={{
            flex: 1,
            maxWidth: '360px',
          }}>
            <p style={{
              fontSize: '14px',
              color: '#777',
              fontWeight: '400',
              letterSpacing: '-0.1px',
              lineHeight: '1.4',
              margin: '0 0 24px 0',
            }}>
              A partner to plan your future
            </p>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}>
              <ServiceItem 
                title="AI strategy"
                body="Positioning, architecture and naming, go to market"
                isVisible={servicesVisible}
                delay={0.3}
              />
              <ServiceItem 
                title="Brand strategy"
                body="Positioning, architecture and naming, go to market"
                isVisible={servicesVisible}
                delay={0.35}
              />
              <ServiceItem 
                title="Product strategy"
                body="New proposition and product development"
                isVisible={servicesVisible}
                delay={0.4}
              />
              <ServiceItem 
                title="Experience strategy"
                body="Experience visioning and ideation, service design"
                isVisible={servicesVisible}
                delay={0.45}
              />
              <ServiceItem 
                title="Org enablement"
                body="Organizational design, strategic planning, optimizing process"
                isVisible={servicesVisible}
                delay={0.5}
              />
            </div>
          </div>

          {/* A partner to bring your brand to life Column */}
          <div style={{
            flex: 1,
            maxWidth: '360px',
          }}>
            <p style={{
              fontSize: '14px',
              color: '#777',
              fontWeight: '400',
              letterSpacing: '-0.1px',
              lineHeight: '1.4',
              margin: '0 0 24px 0',
            }}>
              A partner to bring your brand to life
            </p>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}>
              <ServiceItem 
                title="Creative concepting"
                body="Showcasing the future of the brand"
                isVisible={servicesVisible}
                delay={0.3}
              />
              <ServiceItem 
                title="Brand identity & design"
                body="Design systems, GTM toolkits and assets"
                isVisible={servicesVisible}
                delay={0.35}
              />
              <ServiceItem 
                title="Experience prototyping"
                body="XYZ"
                isVisible={servicesVisible}
                delay={0.4}
              />
              <ServiceItem 
                title="Customer experience design"
                body="Digital, product and physical retail design"
                isVisible={servicesVisible}
                delay={0.45}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section 
        id="team"
        ref={teamRef}
        style={{
          gridColumn: isMobile ? '1' : '2 / 5',
          marginTop: '100px',
          paddingTop: '40px',
          display: 'flex',
          flexDirection: 'column',
          opacity: teamVisible ? 1 : 0,
          transform: teamVisible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}
      >
        {/* Team Intro */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
        }}>
          <p style={{
            fontSize: '14px',
            color: '#777',
            fontWeight: '400',
            letterSpacing: '-0.1px',
            lineHeight: '1.4',
            margin: '0 0 16px 0',
          }}>
            Small team. Smart f#@&!$.
          </p>

          {/* Team Photos Grid */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '4px',
            maxWidth: '620px',
          }}>
            {teamMembers.map((member, i) => (
              <button
                key={member.id}
                onMouseEnter={() => handleMemberHover(member)}
                onMouseLeave={handleMemberLeave}
                onFocus={() => handleMemberHover(member)}
                onBlur={handleMemberLeave}
                style={{
                  font: 'inherit',
                  width: '48px',
                  height: '48px',
                  backgroundColor: 'transparent',
                  borderRadius: '0px',
                  overflow: 'hidden',
                  opacity: teamVisible ? (hoveredMember?.id === member.id ? 0.8 : 1) : 0,
                  transform: teamVisible ? 'scale(1)' : 'scale(0.8)',
                  transition: `transform 0.4s ease ${0.2 + (i * 0.02)}s`,
                  border: 'none',
                  padding: 0,
                  cursor: 'default',
                }}
                aria-label={`${member.name}, ${member.department}`}
              >
                <img 
                  src={teamPlaceholder} 
                  alt={member.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    pointerEvents: 'none',
                  }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Team Footer */}
        <div style={{
          marginTop: '40px',
        }}>
          <div style={{
            height: '16px', // Fixed height to prevent layout shift
            display: 'flex',
            alignItems: 'center',
          }}>
            {hoveredMember && (
              <p style={{
                fontSize: '14px',
                color: 'black',
                fontWeight: '400',
                letterSpacing: '-0.1px',
                lineHeight: '1.4',
                margin: 0,
              }}>
                {hoveredMember.name} <span style={{ color: 'black' }}>/ {hoveredMember.department}</span>
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function BulletItem({ text, isVisible, delay }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateX(0)' : 'translateX(-10px)',
      transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
    }}>
      {/* Bullet Dot */}
      <div style={{
        width: '3px',
        height: '3px',
        backgroundColor: 'black',
        borderRadius: '50%',
        flexShrink: 0,
      }} />
      <p style={{
        fontSize: '14px',
        color: 'black',
        fontWeight: '400',
        letterSpacing: '-0.1px',
        lineHeight: '1.4',
        margin: 0,
      }}>
        {text}
      </p>
    </div>
  );
}

function ServiceItem({ title, body, isVisible, delay }) {
  return (
    <div style={{
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateX(0)' : 'translateX(-10px)',
      transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
    }}>
      <p style={{
        fontSize: '14px',
        color: 'black',
        fontWeight: '500',
        letterSpacing: '-0.1px',
        lineHeight: '1.4',
        margin: '0 0 4px 0',
      }}>
        {title}
      </p>
      <p style={{
        fontSize: '14px',
        color: '#777',
        fontWeight: '400',
        letterSpacing: '-0.1px',
        lineHeight: '1.4',
        margin: 0,
      }}>
        {body}
      </p>
    </div>
  );
}

function Footer({ isMobile, footerRef }) {
  return (
    <footer 
      ref={footerRef}
      style={{
        padding: '200px 10px 0 10px',
        paddingBottom: isMobile ? '0' : '0',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}>
      {/* Faded Logo - Desktop only */}
      {!isMobile && (
        <div style={{
          width: '100%',
          opacity: 0.1,
          lineHeight: 0,
          marginBottom: '0',
          paddingBottom: '0',
          position: 'relative',
          height: '120px',
          overflow: 'hidden',
        }}>
          <div style={{
            width: '100%',
            aspectRatio: '1260 / 208',
            position: 'absolute',
            top: 0,
            left: 0,
          }}>
            <LogoSVG />
          </div>
        </div>
      )}

      {/* Mobile Footer Logo - Last item on page, using cropped SVG */}
      {isMobile && (
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: '10px',
          right: '10px',
          width: 'calc(100% - 20px)',
          opacity: 0.1,
          lineHeight: 0,
          pointerEvents: 'none',
        }}>
          <LogoCroppedSVG />
        </div>
      )}

    </footer>
  );
}
