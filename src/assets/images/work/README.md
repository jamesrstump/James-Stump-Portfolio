# Work Page Images

This directory contains images for the work page showcase.

## Image Requirements

### Google Project
- **google-hero.jpg** (or .png, .webp): Full-width hero image
  - Recommended dimensions: 1260 x 710px
  - Aspect ratio: 1260:710
  
- **google-left.jpg**: Left split image
  - Recommended dimensions: 625 x 516px
  - Aspect ratio: 625:516
  
- **google-right.jpg**: Right split image
  - Recommended dimensions: 625 x 516px
  - Aspect ratio: 625:516

### Puma Project
- **puma-hero.jpg** (or .png, .webp): Full-width hero image
  - Recommended dimensions: 1260 x 710px
  - Aspect ratio: 1260:710
  
- **puma-left.jpg**: Left split image
  - Recommended dimensions: 625 x 516px
  - Aspect ratio: 625:516
  
- **puma-right.jpg**: Right split image
  - Recommended dimensions: 625 x 516px
  - Aspect ratio: 625:516

## How to Add Images

1. Place your image files in this directory with the names listed above
2. Open `src/AgencyHomepage.tsx`
3. Find the `WORK_IMAGES` constant at the top of the file
4. Import your images and update the object:

```javascript
// Import images
import googleHero from './assets/images/work/google-hero.jpg';
import googleLeft from './assets/images/work/google-left.jpg';
import googleRight from './assets/images/work/google-right.jpg';
import pumaHero from './assets/images/work/puma-hero.jpg';
import pumaLeft from './assets/images/work/puma-left.jpg';
import pumaRight from './assets/images/work/puma-right.jpg';

// Update WORK_IMAGES
const WORK_IMAGES = {
  google: {
    hero: googleHero,
    left: googleLeft,
    right: googleRight,
  },
  puma: {
    hero: pumaHero,
    left: pumaLeft,
    right: pumaRight,
  },
};
```

5. Save the file and the images will automatically appear on the work page!

## Image Format Recommendations

- **Format**: JPG for photos, PNG for graphics with transparency, WebP for best compression
- **Optimization**: Compress images before adding them to keep file sizes reasonable
- **Quality**: Use high-quality images that look good at the specified dimensions
