/**
 * Luminance at a point for adaptive cursor (light/dark variant).
 * Samples video frames and images when under the cursor; otherwise uses computed background.
 * Skips the cursor element so we sample content under it.
 * Uses a small fixed source region (in pixels) so the cursor reacts to different parts of a single asset.
 *
 * Video sampling can fail when:
 * - readyState < 2 (video still loading; need HAVE_CURRENT_DATA for a real frame).
 * - Canvas is tainted: if the video has crossOrigin set and the server doesn't send CORS headers,
 *   getImageData() throws. Our Video component omits crossOrigin so same-origin bundled videos
 *   can be sampled. Video uses a separate canvas so taint doesn't break image sampling.
 */

const SAMPLE_SIZE = 5;
/** Source region size in pixels (small = local, reactive within one image/video) */
const SOURCE_SAMPLE_PX = 24;
let sharedCanvas: HTMLCanvasElement | null = null;
let sharedCtx: CanvasRenderingContext2D | null = null;
let videoCanvas: HTMLCanvasElement | null = null;
let videoCtx: CanvasRenderingContext2D | null = null;

function getCanvas(): CanvasRenderingContext2D | null {
  if (typeof document === 'undefined') return null;
  if (!sharedCanvas) {
    sharedCanvas = document.createElement('canvas');
    sharedCanvas.width = SAMPLE_SIZE;
    sharedCanvas.height = SAMPLE_SIZE;
    sharedCtx = sharedCanvas.getContext('2d', { willReadFrequently: true });
  }
  return sharedCtx;
}

/** Separate canvas for video so a tainted video doesn't break image sampling. */
function getVideoCanvas(): CanvasRenderingContext2D | null {
  if (typeof document === 'undefined') return null;
  if (!videoCanvas) {
    videoCanvas = document.createElement('canvas');
    videoCanvas.width = SAMPLE_SIZE;
    videoCanvas.height = SAMPLE_SIZE;
    videoCtx = videoCanvas.getContext('2d', { willReadFrequently: true });
  }
  return videoCtx;
}

/** Discard the shared canvas so the next sample uses a fresh one (e.g. after CORS taint on image). */
function discardCanvas(): void {
  sharedCanvas = null;
  sharedCtx = null;
}

function isCursorEl(el: Element): boolean {
  return el.hasAttribute('data-tp-cursor') || el.closest('[data-tp-cursor]') !== null;
}

function parseBg(rgba: string): { r: number; g: number; b: number } | null {
  if (!rgba || rgba === 'transparent' || rgba === 'rgba(0, 0, 0, 0)') return null;
  const m = rgba.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*[\d.]+)?\)/);
  if (m) {
    const a = rgba.startsWith('rgba') ? parseFloat(rgba.split(',')[3]?.replace(')', '').trim() || '0') : 1;
    if (a < 0.5) return null;
    return { r: parseInt(m[1], 10), g: parseInt(m[2], 10), b: parseInt(m[3], 10) };
  }
  const hex = rgba.match(/^#([0-9a-fA-F]{6})$/);
  if (hex) {
    const n = parseInt(hex[1], 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }
  return null;
}

function luminanceFromRgb(r: number, g: number, b: number): number {
  return 0.299 * (r / 255) + 0.587 * (g / 255) + 0.114 * (b / 255);
}

/** Average luminance over full ImageData (reduces flicker at edges) */
function averageLuminanceFromImageData(data: ImageData): number {
  const d = data.data;
  let sum = 0;
  let n = 0;
  for (let i = 0; i < d.length; i += 4) {
    const a = d[i + 3];
    if (a < 128) continue;
    sum += luminanceFromRgb(d[i], d[i + 1], d[i + 2]);
    n++;
  }
  return n === 0 ? 0.5 : sum / n;
}

function luminance(rgb: { r: number; g: number; b: number }): number {
  return luminanceFromRgb(rgb.r, rgb.g, rgb.b);
}

function luminanceFromElement(el: Element | null): number | null {
  let cur: Element | null = el;
  while (cur && cur !== document.body) {
    const bg = window.getComputedStyle(cur).backgroundColor;
    const rgb = parseBg(bg);
    if (rgb) return luminance(rgb);
    cur = cur.parentElement;
  }
  return null;
}

/** Map viewport point to source rect for object-fit: cover; returns sx, sy, sw, sh in source coords */
function coverMap(
  clientX: number,
  clientY: number,
  rect: DOMRect,
  sourceWidth: number,
  sourceHeight: number
): { sx: number; sy: number; sw: number; sh: number } {
  const x = clientX - rect.left;
  const y = clientY - rect.top;
  const elAspect = rect.width / rect.height;
  const srcAspect = sourceWidth / sourceHeight;
  let drawW: number, drawH: number, drawX: number, drawY: number;
  if (srcAspect > elAspect) {
    drawH = rect.height;
    drawW = sourceWidth * (rect.height / sourceHeight);
    drawX = (rect.width - drawW) / 2;
    drawY = 0;
  } else {
    drawW = rect.width;
    drawH = sourceHeight * (rect.width / sourceWidth);
    drawX = 0;
    drawY = (rect.height - drawH) / 2;
  }
  const u = (x - drawX) / drawW;
  const v = (y - drawY) / drawH;
  const size = Math.min(SOURCE_SAMPLE_PX, sourceWidth, sourceHeight);
  const sx = Math.max(0, Math.min((u * sourceWidth) - size / 2, sourceWidth - size));
  const sy = Math.max(0, Math.min((v * sourceHeight) - size / 2, sourceHeight - size));
  const sw = Math.max(1, size);
  const sh = Math.max(1, size);
  return { sx, sy, sw, sh };
}

function sampleVideo(video: HTMLVideoElement, clientX: number, clientY: number): number | null {
  const rect = video.getBoundingClientRect();
  if (clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) return null;
  const w = video.videoWidth;
  const h = video.videoHeight;
  const readyState = video.readyState;
  // HAVE_METADATA (1) gives dimensions; try sampling (may be black until HAVE_CURRENT_DATA)
  if (!w || !h || readyState < 1) return null;
  const ctx = getVideoCanvas();
  if (!ctx) return null;
  try {
    const { sx, sy, sw, sh } = coverMap(clientX, clientY, rect, w, h);
    ctx.drawImage(video, sx, sy, sw, sh, 0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
    const data = ctx.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
    const L = averageLuminanceFromImageData(data);
    // readyState 1 can yield a black frame; don't lock cursor to light from that
    if (readyState < 2 && L < 0.05) return null;
    return L;
  } catch {
    return null;
  }
}

function sampleImage(img: HTMLImageElement, clientX: number, clientY: number): number | null {
  const rect = img.getBoundingClientRect();
  if (clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) return null;
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  if (!w || !h) return null;
  const ctx = getCanvas();
  if (!ctx) return null;
  try {
    const { sx, sy, sw, sh } = coverMap(clientX, clientY, rect, w, h);
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
    const data = ctx.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
    return averageLuminanceFromImageData(data);
  } catch {
    discardCanvas();
    return null;
  }
}

/**
 * Relative luminance 0–1 at (clientX, clientY), or null.
 * When over a work tile, explicitly sample its video/img so we don't rely on hit-test order.
 */
export function getLuminanceAtPoint(clientX: number, clientY: number): number | null {
  if (typeof document === 'undefined') return null;
  const elements = document.elementsFromPoint(clientX, clientY).filter((el) => !isCursorEl(el));

  // When over a work asset, sample the media inside that tile directly (avoids overlay/stacking issues).
  // Resolve to the tile that actually contains video/img (in compact nav, an inner overlay also has the attribute but no media).
  let mediaContainer: Element | null = elements.find((el) => el.closest?.('[data-tp-project-media]'))?.closest?.('[data-tp-project-media]') ?? null;
  while (mediaContainer && !mediaContainer.querySelector('video') && !mediaContainer.querySelector('img')) {
    mediaContainer = mediaContainer.parentElement?.closest?.('[data-tp-project-media]') ?? null;
  }
  if (mediaContainer) {
    const video = mediaContainer.querySelector('video');
    const img = mediaContainer.querySelector('img');
    if (video) {
      const L = sampleVideo(video as HTMLVideoElement, clientX, clientY);
      if (L !== null) return L;
    }
    if (img) {
      const L = sampleImage(img as HTMLImageElement, clientX, clientY);
      if (L !== null) return L;
    }
    // Over work tile but sampling failed (e.g. video not ready, canvas tainted) – assume dark content so cursor stays light
    return 0.3;
  }

  // Else: try any video/img in the hit-test stack (e.g. About page hero, team images)
  const mediaElements = new Set<Element>();
  for (let i = 0; i < elements.length; i++) {
    const el = elements[i];
    if (el.tagName === 'VIDEO') {
      const L = sampleVideo(el as HTMLVideoElement, clientX, clientY);
      if (L !== null) return L;
      // Video sampling failed (e.g. not ready, CORS): try poster img in same container (About hero)
      const poster = el.parentElement?.querySelector('img');
      if (poster && poster.getBoundingClientRect().width > 0) {
        const posterL = sampleImage(poster as HTMLImageElement, clientX, clientY);
        if (posterL !== null) return posterL;
      }
      mediaElements.add(el);
    } else if (el.tagName === 'IMG') {
      const L = sampleImage(el as HTMLImageElement, clientX, clientY);
      if (L !== null) return L;
      mediaElements.add(el);
    }
  }

  // Fallback: computed background (covers About page sections, text areas, etc.)
  // Skip media elements and their ancestors so we don't use the container's solid color (e.g. white) for the whole video area
  const isMediaOrAncestor = (el: Element) =>
    mediaElements.has(el) || [...mediaElements].some((media) => el.contains(media));
  for (let i = 0; i < elements.length; i++) {
    const el = elements[i];
    if (isMediaOrAncestor(el)) continue;
    const L = luminanceFromElement(el);
    if (L !== null) return L;
  }
  // Last resort: page background so cursor adapts everywhere (e.g. About page)
  const bodyL = luminanceFromElement(document.body);
  return bodyL ?? null;
}
