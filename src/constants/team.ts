/**
 * Team member data structure and utilities
 * Parses team member information from photo filenames
 */

export interface TeamMember {
  id: string; // Filename without extension (used as unique identifier)
  name: string;
  department: string | null;
  filename: string; // Original filename with extension
  imageSrc: string; // Imported image source
}

/**
 * Parses a filename to extract name and department
 * Supports formats:
 * - "FirstName LastName : Department.png" -> { name: "FirstName LastName", department: "Department" }
 * - "FirstName LastName - Department.png" -> { name: "FirstName LastName", department: "Department" }
 * - "FirstName LastName.png" -> { name: "FirstName LastName", department: null }
 *
 * @param filename - The full filename (e.g., "James Stump : Design.png")
 * @returns Object with name and department
 */
export function parseTeamMemberFilename(filename: string): { name: string; department: string | null } {
  // Remove file extension
  const nameWithoutExt = filename.replace(/\.(png|jpg|jpeg)$/i, '').trim();

  // Prefer " : " then " - " as department separator
  const colonSep = ' : ';
  const dashSep = ' - ';
  const colonIndex = nameWithoutExt.indexOf(colonSep);
  const dashIndex = nameWithoutExt.indexOf(dashSep);

  const useColon = colonIndex !== -1;
  const useDash = dashIndex !== -1 && (colonIndex === -1 || dashIndex < colonIndex);
  const sep = useColon ? colonSep : useDash ? dashSep : '';
  const sepIndex = useColon ? colonIndex : useDash ? dashIndex : -1;

  if (sepIndex !== -1) {
    const name = nameWithoutExt.substring(0, sepIndex).trim();
    const department = nameWithoutExt.substring(sepIndex + sep.length).trim();
    return {
      name: name || nameWithoutExt,
      department: department || null,
    };
  }
  return {
    name: nameWithoutExt,
    department: null,
  };
}

/**
 * Creates a TeamMember object from a filename and image source
 * 
 * @param filename - The full filename (e.g., "James Stump : Design.png")
 * @param imageSrc - The imported image source
 * @returns TeamMember object
 */
export function createTeamMemberFromFilename(
  filename: string,
  imageSrc: string
): TeamMember {
  const { name, department } = parseTeamMemberFilename(filename);
  const id = filename.replace(/\.(png|jpg|jpeg)$/i, ''); // ID is filename without extension
  
  return {
    id,
    name,
    department,
    filename,
    imageSrc,
  };
}

/**
 * Shuffles an array using Fisher-Yates algorithm
 * Creates a new array to avoid mutating the original
 * 
 * @param array - The array to shuffle
 * @returns A new shuffled array
 */
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
