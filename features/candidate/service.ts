import type { CandidateEvidence } from './types';

export interface CandidateApplicationRecord {
  id: string;
  roleTitle: string;
  company: string;
  logo: string;
  logoBg: string;
  location: string;
  appliedDate: string;
  currentStage: 'CV Review' | 'AI Interview' | 'Evidence Review' | 'Human Decision';
  stageNumber: number;
  status: 'Under Review' | 'Scheduled' | 'Completed' | 'Shortlisted' | 'Offered';
  nextAction?: string;
  assessmentDeadline?: string;
}

export interface CandidateEvidenceRecord extends CandidateEvidence {
  type: 'github' | 'figma' | 'portfolio' | 'certification';
  verifiedCompetency: string;
  verifiedScore: string;
  dateAdded: string;
}

const candidateApplications: CandidateApplicationRecord[] = [
  { id: 'app-1', roleTitle: 'Senior Product Manager', company: 'TechNova', logo: 'TN', logoBg: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30', location: 'London, UK (Remote)', appliedDate: 'Aug 24, 2026', currentStage: 'AI Interview', stageNumber: 3, status: 'Scheduled', nextAction: 'Complete AI Behavioral Assessment', assessmentDeadline: 'Aug 31, 2026' },
  { id: 'app-2', roleTitle: 'Backend Engineer', company: 'CodeCore', logo: 'CC', logoBg: 'bg-blue-500/20 text-blue-400 border-blue-500/30', location: 'Berlin, Germany', appliedDate: 'Aug 20, 2026', currentStage: 'Evidence Review', stageNumber: 4, status: 'Under Review', nextAction: 'Hiring team evaluating GitHub evidence' },
  { id: 'app-3', roleTitle: 'UI/UX Designer', company: 'PixelWorks', logo: 'PW', logoBg: 'bg-pink-500/20 text-pink-400 border-pink-500/30', location: 'Amsterdam, Netherlands', appliedDate: 'Aug 18, 2026', currentStage: 'Human Decision', stageNumber: 5, status: 'Shortlisted', nextAction: 'Final interview invite pending' },
];

const candidateEvidence: CandidateEvidenceRecord[] = [
  { id: 'ev-1', title: 'E-commerce Microservices Architecture', type: 'github', url: 'github.com/alexrivera/ecommerce-microservices', description: '', verifiedCompetency: 'Ownership & Systems Design', verifiedScore: '92%', dateAdded: 'Aug 15, 2026' },
  { id: 'ev-2', title: 'Design System & Component Library', type: 'figma', url: 'figma.com/@alexrivera/design-system-2026', description: '', verifiedCompetency: 'Collaboration & Usability', verifiedScore: '89%', dateAdded: 'Aug 10, 2026' },
  { id: 'ev-3', title: 'AWS Certified Solutions Architect - Professional', type: 'certification', url: 'credly.com/org/aws/cert/109238', description: '', verifiedCompetency: 'Cloud Architecture & Reliability', verifiedScore: 'Verified', dateAdded: 'Jul 28, 2026' },
];

export async function getCandidateApplications(): Promise<CandidateApplicationRecord[]> {
  return candidateApplications;
}

export function getCandidateEvidence(): CandidateEvidenceRecord[] {
  return candidateEvidence;
}
