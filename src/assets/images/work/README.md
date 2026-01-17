# Work Page Assets

This directory contains assets for the work page showcase. The work page now uses **video assets** instead of images.

**Note**: Video assets are stored in `src/assets/videos/work/` with a specific folder structure. See the [videos README](../videos/work/README.md) for complete details.

## Quick Reference

### Folder Structure

Assets are organized by project and file type:

```
videos/work/
├── gemini/
│   ├── mp4/          # MP4 video files
│   ├── webm/         # WebM video files (optional)
│   └── jpeg/         # Poster/fallback images
└── Puma/
    ├── mp4/          # MP4 video files
    ├── webm/         # WebM video files (optional)
    └── jpg/          # Poster/fallback images
```

### Asset Requirements Summary

#### Google Gemini Project (`gemini/`)

**MP4 Videos** (`mp4/`):
- `tp-gemini-hero.mp4` - Desktop hero (1260:710)
- `mobile-tp-gemini-hero.mp4` - Mobile hero (625:710)
- `tp-gemini-left.mp4` - Left split (625:710)
- `tp-gemini-right.mp4` - Right split (625:710)

**WebM Videos** (`webm/`) - Optional:
- Matching WebM versions for better compression

**Poster Images** (`jpeg/`):
- Matching JPG files for fallback display

#### Puma Project (`Puma/`)

**MP4 Videos** (`mp4/`):
- `puma-hero.mp4` - Desktop hero (1260:710)
- `mobile-puma-hero.mp4` - Mobile hero (625:516)
- `puma-left.mp4` - Left split (625:516)
- `puma-right.mp4` - Right split (625:516)

**WebM Videos** (`webm/`) - Optional:
- Matching WebM versions for better compression

**Poster Images** (`jpg/`):
- Matching JPG files for fallback display

## Mobile Hero Assets

Each project requires a separate mobile hero asset:

- **Gemini**: `mobile-tp-gemini-hero.mp4` with aspect ratio **625:710**
- **Puma**: `mobile-puma-hero.mp4` with aspect ratio **625:516**

Mobile heroes automatically replace desktop heroes on breakpoints ≤768px to ensure larger real estate and maintain visual impact.

## How Assets Are Used

1. **MP4 files** are the primary video source
2. **WebM files** (if provided) are used as an alternative source for better compression
3. **JPG files** are displayed as poster images before the video loads
4. **Mobile hero assets** automatically replace desktop heroes on mobile breakpoints

All assets are automatically imported and used by the Video component in `AgencyHomepage.tsx`.

## Full Documentation

For complete details on:
- Video format specifications
- Bitrate and quality recommendations
- File size targets
- Naming conventions
- Upload guidelines

See: [`src/assets/videos/work/README.md`](../videos/work/README.md)
