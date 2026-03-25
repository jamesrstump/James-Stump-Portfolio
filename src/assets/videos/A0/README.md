# About Page Hero (A0)

Video and poster assets for the About page introduction hero. Imports live in `src/constants/assets.ts` as `ABOUT_ASSETS`.

## Folder structure

Same pattern as work-page project folders under `P0/` (`mp4`, `webm`, `jpeg`):

```
A0/
├── mp4/
│   ├── A0-01.mp4    # desktop hero
│   └── A0-01M.mp4   # mobile hero
├── webm/
│   ├── A0-01.webm
│   └── A0-01M.webm
└── jpeg/
    ├── A0-01.png    # desktop poster (while video loads / fallback)
    └── A0-01M.png   # mobile poster
```

## Naming

- **Desktop hero:** `A0-01`
- **Mobile hero:** `A0-01M` (suffix `M`)

Poster files use the same base names as the videos. You can use `.jpg` or `.png` in `jpeg/` as long as the import path in `assets.ts` matches the file on disk.

## Video format

- **Primary:** MP4 (H.264), no audio (muted for autoplay)
- **Optional:** WebM (VP9) for smaller files where supported

### Hero — desktop (`A0-01`)

- Aspect ratio: **945:533** (layout in app: `945 / 533`)
- Recommended resolution: 945×533 or 1890×1066 (2×)
- Bitrate: roughly 2–4 Mbps for short clips
- Frame rate: 24–30 fps

### Hero — mobile (`A0-01M`)

- Aspect ratio: **625:710** (layout in app: `625 / 710`)
- Bitrate: roughly 3–5 Mbps for short clips
- Frame rate: 24–30 fps

## Posters

Place a still (first frame or custom thumbnail) in `jpeg/` for each variant so the `Video` component can show it before the file loads, matching homepage project heroes.
