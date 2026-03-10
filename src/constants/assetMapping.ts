/**
 * Reference-only: not imported by the app. Internal mapping of anonymized asset codes
 * for development/debugging – paths remain opaque in production.
 *
 * Folder codes: L0 (partners), T0 (team), P0 (work), A0 (about)
 *
 * Asset role codes (per project): 01=hero, 01M=hero mobile, 02=left, 03=right,
 * 04=large, 04M=large mobile, 05=large2, 05M=large2 mobile, 06=large3, 06M=large3 mobile,
 * 07=large4, 07M=large4 mobile, 08=gaming-hero, 08M=gaming-hero mobile, 09=gaming-left, 10=gaming-right
 */

export const PROJECT_CODE_TO_NAME: Record<string, string> = {
  P001: 'gemini',
  P002: 'selectedWork',
  P003: 'pixel',
  P004: 'chromebook',
  P005: 'selectedWork',
};
