export interface CandidateJob {
  id: string;
  title: string;
  company: string;
  logo: string;
  logoBg: string;
  location: string;
  type: string;
  level: string;
  industry: string;
  salary?: string;
  postedAgo: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  competencies: string[];
  tags: string[];
  isRemote: boolean;
}

export interface CandidateEvidence {
  id: string;
  title: string;
  type: 'github' | 'figma' | 'portfolio' | 'certification' | 'document' | 'other';
  url: string;
  description: string;
}

export interface AssessmentQuestion {
  id: number;
  competency: string;
  question: string;
  context: string;
  suggestedFocus: string[];
}

export interface CandidateApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  appliedDate: string;
  status: 'Applied' | 'CV Reviewed' | 'Assessment Pending' | 'Assessment Completed' | 'Under Review' | 'Shortlisted' | 'Rejected';
  stageNumber: number; // 1: Experience, 2: Evidence, 3: Behavioral, 4: Role Alignment, 5: Decision
  overallScore?: number;
  evidence: CandidateEvidence[];
  assessmentCompleted: boolean;
  scheduledAssessmentDate?: string;
}
