# Work Page Videos (P0)

Video assets for the work page are organized by project code (P001–P005). All imports are centralized in `src/constants/assets.ts`.

The **About page** hero uses the same `mp4` / `webm` / `jpeg` layout under [`../A0/README.md`](../A0/README.md) (`ABOUT_ASSETS`).

## Folder structure

Each project has a subdirectory with type-specific subfolders:

```
P0/
├── P001/          # Gemini
│   ├── mp4/       # MP4 video files
│   ├── webm/      # WebM (optional)
│   └── jpeg/      # Poster/fallback images
├── P002/          # Selected work (partial)
├── P003/          # Google Pixel 10a
├── P004/          # Chromebook
├── P005/          # Polk (selected work)
└── selected-work/ # Docs only; app imports from P002/ and P005/
```

## Naming convention

- **Hero:** `Pxxx-01.mp4` (desktop), `Pxxx-01M.mp4` (mobile)
- **Left/right split:** `Pxxx-02.mp4`, `Pxxx-03.mp4`
- **Additional roles:** 04/04M, 05/05M, 06/06M, 07/07M, 08/08M (gaming hero), 09, 10 (gaming left/right)
- **Posters:** Same base name in `jpeg/` (e.g. `P001-01.jpg`, `P001-01M.jpg`)

## Projects and usage

| Code  | App key       | Notes |
|-------|---------------|--------|
| P001  | gemini        | Hero + left/right split; WebM + posters |
| P002  | selectedWork  | Items 1, 2, 6 in selected-work carousel (01, 01M, 05, 07, 07M) |
| P003  | pixel         | Single hero (desktop + mobile); WebM + posters |
| P004  | chromebook    | Top hero, main hero, left (02) + right (07); full-width mid (05/05M) |
| P005  | selectedWork  | Items 3, 4, 5 in selected-work carousel |

## Video format

- **Primary:** MP4 (H.264), no audio (muted for autoplay)
- **Optional:** WebM (VP9) for better compression
- **Posters:** JPEG in `jpeg/` for each video

Aspect ratios (match other project heroes): desktop `1260/710`, mobile `625/710`.
