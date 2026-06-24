export type Sector = 'business' | 'school' | 'ngo';

export interface PainPoint {
  id: string;
  label: string;
  problem: string;
  solutionTitle: string;
  solutionDesc: string;
  outcome: string;
  metric: string;
  systemName: string;
  keyFeatures: string[];
}

export interface SectorData {
  name: string;
  description: string;
  oneLiner: string;
  painPoints: PainPoint[];
}

export interface Quote {
  text: string;
  author: string;
}

export interface ProjectProposal {
  id: string;
  name: string;
  email: string;
  organizationName: string;
  sector: Sector;
  primaryGoal: string;
  features: string[];
  message: string;
  status: 'pending' | 'viewed' | 'approved';
  timestamp: string;
  estimatedTimeline: string;
}
