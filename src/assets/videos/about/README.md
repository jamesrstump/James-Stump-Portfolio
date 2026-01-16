# About Page Videos

This directory contains video assets for the about page hero section.

## Video Requirements

### Hero Video

- **hero-desktop.mp4**: Desktop hero video
  - Aspect ratio: 945:533
  - Recommended resolution: 945×533 or 1890×1066 (2x retina)
  - Bitrate: 2-4 Mbps
  - Frame rate: 24-30 fps
  - File size target: < 6MB for 15-20 second clips

- **hero-mobile.mp4**: Mobile hero video
  - Aspect ratio: 9:16 (portrait)
  - Recommended resolution: 1080×1920
  - Bitrate: 3-5 Mbps
  - Frame rate: 24-30 fps
  - File size target: < 6MB for 15-20 second clips

## Optional WebM Versions

For better compression, you can also provide WebM (VP9) versions:
- hero-desktop.webm
- hero-mobile.webm

## Poster Images

Each video should have a corresponding poster image (first frame or custom thumbnail) for the fallback. These should be placed in `src/assets/images/about/` with matching names:
- hero-desktop-poster.jpg
- hero-mobile-poster.jpg

## Video Format

- **Primary**: MP4 (H.264)
- **Profile**: High Profile (H.264 High)
- **Level**: 4.0 or 4.1
- **Audio**: None (muted videos for autoplay)
- **Keyframe Interval**: Every 2-3 seconds
