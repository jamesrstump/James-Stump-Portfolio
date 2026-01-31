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
 * - "FirstName LastName.png" -> { name: "FirstName LastName", department: null }
 * 
 * @param filename - The full filename (e.g., "James Stump : Design.png")
 * @returns Object with name and department
 */
export function parseTeamMemberFilename(filename: string): { name: string; department: string | null } {
  // Remove file extension
  const nameWithoutExt = filename.replace(/\.(png|jpg|jpeg)$/i, '').trim();
  
  // Check if filename contains " : " separator for department
  const departmentSeparator = ' : ';
  const separatorIndex = nameWithoutExt.indexOf(departmentSeparator);
  
  if (separatorIndex !== -1) {
    // Has department
    const name = nameWithoutExt.substring(0, separatorIndex).trim();
    const department = nameWithoutExt.substring(separatorIndex + departmentSeparator.length).trim();
    return {
      name: name || nameWithoutExt, // Fallback to full string if name is empty
      department: department || null,
    };
  } else {
    // No department in filename
    return {
      name: nameWithoutExt,
      department: null,
    };
  }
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
