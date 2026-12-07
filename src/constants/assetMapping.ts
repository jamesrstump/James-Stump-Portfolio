/**
 * Reference-only: not imported by the app. Internal mapping of anonymized asset codes
 * for development/debugging – paths remain opaque in production.
 *
 * Folder codes: L0 (partners), P0 (work)
 *
 * Asset role codes (per project): 01=hero, 01M=hero mobile, 02=left, 03=right, 04=second-row left, 05=second-row right
 */

export const PROJECT_CODE_TO_NAME: Record<string, string> = {
  P001: 'gemini',
  P002: 'hargreavesLansdown',
  P003: 'chromebook',
  P004: 'chromebookGaming',
  P005: 'selectedWork',
  P006: 'bowersWilkins', // hidden from work feed for launch
  P007: 'geminiRetail',
  P008: 'googlebook',
};
