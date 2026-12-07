# Work Page Videos (P0)

Video assets for the work page are organized by project code (P001–P008). All imports are centralized in `src/constants/assets.ts`.

## Folder structure

Each project has a subdirectory with type-specific subfolders:

```
P0/
├── P001/          # Gemini
│   ├── mp4/       # MP4 video files
│   ├── webm/      # WebM (optional)
│   └── jpeg/      # Poster/fallback images (and static project images)
├── P002/          # Hargreaves Lansdown
├── P003/          # Chromebook
├── P004/          # Chromebook Gaming
├── P005/          # Polk Audio
├── P006/          # Bowers & Wilkins (assets kept; hidden from feed for launch)
├── P007/          # Gemini Retail (static images in jpeg/ only)
├── P008/          # Googlebook (mp4 hero + row 3 right; jpeg stills for the other tiles)
└── selected-work/ # Docs only (legacy)
```

## Naming convention

- **Hero:** `Pxxx-01.mp4` (desktop), `Pxxx-01M.mp4` (mobile) — or `.png`/`.jpg` for static heroes
- **Left/right split:** `Pxxx-02`, `Pxxx-03`
- **Second split row:** `Pxxx-04` (left), `Pxxx-05` (right)
- **Posters:** Same base name in `jpeg/` (e.g. `P001-01.jpg`, `P001-01M.jpg`)

## Projects and usage

| Code  | App key              | Notes |
|-------|----------------------|--------|
| P001  | gemini               | Hero + left/right split; WebM + posters |
| P002  | hargreavesLansdown   | Static hero (01/01M) + static left (02) + MP4 right (03); WebM/poster TBD |
| P003  | chromebook           | Hero (01) + left/right (02, 03) |
| P004  | chromebookGaming     | Hero (01) + left/right (02, 03); split tiles are physical copies of P003-02/03 |
| P005  | selectedWork         | Polk Audio section (01, 01M, 02, 03) |
| P006  | bowersWilkins        | Hero + left video + right image; **hidden from work feed for launch** |
| P007  | geminiRetail         | Static hero (01/01M) + static left (02) + static right (03); feed position is directly under Googlebook |
| P008  | googlebook           | MP4 hero (01/01M) + static row 2 (02, 03) + static left / MP4 right on row 3 (04, 05); WebM/poster TBD; feed position is directly under Gemini |

## Video format

- **Primary:** MP4 (H.264), no audio (muted for autoplay)
- **Optional:** WebM (VP9) for better compression
- **Posters:** JPEG in `jpeg/` for each video

Aspect ratios (match other project heroes): desktop `1260/710`, mobile `625/710`.
