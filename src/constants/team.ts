/**
 * Team member data structure
 * Display order and metadata – single source of truth for name/department
 */

export interface TeamMember {
  id: string;
  name: string;
  department: string | null;
  imageKey: string;
  /** When true, member is not shown (e.g. for future use). Code and assets remain in place. */
  hidden?: boolean;
}

/** Display order and metadata for leadership team on About page */
export const TEAM_MEMBERS: TeamMember[] = [
  { id: 'T01', name: 'Dusan Hamlin', department: 'CEO', imageKey: 'T01' },
  { id: 'T02', name: 'Ben Aldred', department: 'Global Design', imageKey: 'T02' },
  { id: 'T03', name: 'Aman Paul', department: 'Global Strategy', imageKey: 'T03' },
  { id: 'T04', name: 'Tori Jefferson', department: 'Managing Director', imageKey: 'T04' },
  { id: 'T05', name: 'Jane S', department: 'Managing Director UK', imageKey: 'T05', hidden: true },
  { id: 'T06', name: 'Lynette Webb', department: 'Global AI Strategy', imageKey: 'T06' },
  { id: 'T07', name: 'Harry Bibracher-Newell', department: 'Finance Director', imageKey: 'T07' },
  { id: 'T08', name: 'Elliott Holman', department: 'Design', imageKey: 'T08' },
];
