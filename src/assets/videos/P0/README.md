# Work Page Videos

This directory contains video assets for the work page showcase. Assets are organized by project and file type.

## Folder Structure

Each project has its own subdirectory with three type-specific subfolders:

```
work/
├── gemini/
│   ├── mp4/          # MP4 video files
│   ├── webm/         # WebM video files (optional, for better compression)
│   └── jpeg/         # Poster/fallback images
└── Puma/
    ├── mp4/          # MP4 video files
    ├── webm/         # WebM video files (optional, for better compression)
    └── jpg/          # Poster/fallback images
```

## Video Requirements

### Google Gemini Project

Videos should be placed in `gemini/` subdirectory, organized by type:

#### MP4 Videos (`gemini/mp4/`)

- **tp-gemini-hero.mp4**: Desktop hero video (full-width)
  - Aspect ratio: 1260:710
  - Recommended resolution: 1260×710 or 1920×1080
  - Bitrate: 1.5-2.5 Mbps
  - Frame rate: 24-30 fps
  - File size target: < 5MB for 10-15 second clips
  - **Used on desktop breakpoints only**
  
- **mobile-tp-gemini-hero.mp4**: Mobile hero video
  - **Aspect ratio: 625:710** (matches left/right split images on mobile)
  - Recommended resolution: 625×710 or 1250×1420 (2x retina)
  - Bitrate: 1.5-2.5 Mbps
  - Frame rate: 24-30 fps
  - File size target: < 4MB for 10-15 second clips
  - **Used on mobile breakpoints (≤768px)**
  - **Important**: This aspect ratio ensures the hero has larger real estate and maintains visual impact on mobile devices
  
- **tp-gemini-left.mp4**: Left split video
  - Aspect ratio: 625:710
  - Recommended resolution: 625×710 or 1250×1420 (2x retina)
  - Bitrate: 1.5-3 Mbps
  - Frame rate: 24-30 fps
  - File size target: < 3MB for 10-15 second clips
  
- **tp-gemini-right.mp4**: Right split video
  - Aspect ratio: 625:710
  - Recommended resolution: 625×710 or 1250×1420 (2x retina)
  - Bitrate: 1.5-3 Mbps
  - Frame rate: 24-30 fps
  - File size target: < 3MB for 10-15 second clips

#### WebM Videos (`gemini/webm/`) - Optional

For better compression, provide WebM (VP9) versions with matching names:
- tp-gemini-hero.webm
- mobile-tp-gemini-hero.webm
- tp-gemini-left.webm
- tp-gemini-right.webm

#### Poster Images (`gemini/jpeg/`)

Fallback images shown before video loads, with matching names:
- tp-gemini-hero.jpg
- mobile-tp-gemini-hero.jpg
- tp-gemini-left.jpg
- tp-gemini-right.jpg

### Puma Project

Videos should be placed in `Puma/` subdirectory, organized by type:

#### MP4 Videos (`Puma/mp4/`)

- **puma-hero.mp4**: Desktop hero video (full-width)
  - Aspect ratio: 1260:710
  - Recommended resolution: 1260×710 or 1920×1080
  - Bitrate: 1.5-2.5 Mbps
  - Frame rate: 24-30 fps
  - File size target: < 5MB for 10-15 second clips
  - **Used on desktop breakpoints only**
  
- **mobile-puma-hero.mp4**: Mobile hero video
  - **Aspect ratio: 625:516** (matches left/right split images on mobile)
  - Recommended resolution: 625×516 or 1250×1032 (2x retina)
  - Bitrate: 1.5-2.5 Mbps
  - Frame rate: 24-30 fps
  - File size target: < 4MB for 10-15 second clips
  - **Used on mobile breakpoints (≤768px)**
  - **Important**: This aspect ratio ensures the hero has larger real estate and maintains visual impact on mobile devices
  
- **puma-left.mp4**: Left split video
  - Aspect ratio: 625:516
  - Recommended resolution: 625×516 or 1250×1032 (2x retina)
  - Bitrate: 1.5-3 Mbps
  - Frame rate: 24-30 fps
  - File size target: < 3MB for 10-15 second clips
  
- **puma-right.mp4**: Right split video
  - Aspect ratio: 625:516
  - Recommended resolution: 625×516 or 1250×1032 (2x retina)
  - Bitrate: 1.5-3 Mbps
  - Frame rate: 24-30 fps
  - File size target: < 3MB for 10-15 second clips

#### WebM Videos (`Puma/webm/`) - Optional

For better compression, provide WebM (VP9) versions with matching names:
- puma-hero.webm
- mobile-puma-hero.webm
- puma-left.webm
- puma-right.webm

#### Poster Images (`Puma/jpg/`)

Fallback images shown before video loads, with matching names:
- puma-hero.jpg
- mobile-puma-hero.jpg
- puma-left.jpg
- puma-right.jpg

## Mobile Hero Assets

**Important**: Each project should have a separate mobile hero asset for optimal mobile viewing:

- Mobile hero assets use a different aspect ratio that matches the left/right split images:
  - **Gemini**: 625:710
  - **Puma**: 625:516
- This ensures the hero has larger real estate and maintains visual impact on mobile devices
- The mobile hero automatically replaces the desktop hero on breakpoints ≤768px

### Guidelines for Mobile Hero Assets

1. **Aspect Ratio**: Match the left/right split images for your project
   - Gemini: **625:710**
   - Puma: **625:516**
2. **Naming Convention**: Prefix with `mobile-` (e.g., `mobile-puma-hero.mp4`)
3. **Placement**: Store in the same type folder as the desktop hero asset (e.g., `Puma/mp4/mobile-puma-hero.mp4`)
4. **Content**: Optimize content for vertical/mobile viewing while maintaining brand consistency
5. **Quality**: Maintain the same quality standards as desktop assets

## Asset Organization

### File Type Folders

Each project directory contains three subfolders:

- **`mp4/`**: Primary MP4 video files (required)
- **`webm/`**: Optional WebM versions for better compression
- **`jpg/`**: Poster/fallback images (recommended for better loading experience)

### Naming Convention

All assets follow a consistent naming pattern:
- Desktop hero: `[project]-hero.mp4` (e.g., `puma-hero.mp4`)
- Mobile hero: `mobile-[project]-hero.mp4` (e.g., `mobile-puma-hero.mp4`)
- Left split: `[project]-left.mp4` (e.g., `puma-left.mp4`)
- Right split: `[project]-right.mp4` (e.g., `puma-right.mp4`)

The same naming applies to WebM and JPG files in their respective folders.

## Video Format Specifications

- **Primary Format**: MP4 (H.264)
- **Profile**: High Profile (H.264 High)
- **Level**: 4.0 or 4.1
- **Audio**: None (muted videos for autoplay)
- **Keyframe Interval**: Every 2-3 seconds
- **WebM Format** (optional): VP9 codec for better compression

## How Assets Are Used

1. **MP4 files** are the primary video source
2. **WebM files** (if provided) are used as an alternative source for better compression
3. **JPG files** are displayed as poster images before the video loads
4. **Mobile hero assets** automatically replace desktop heroes on mobile breakpoints

All assets are automatically imported and used by the Video component in `AgencyHomepage.tsx`.
