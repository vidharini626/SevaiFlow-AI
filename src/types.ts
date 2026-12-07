import type { LanguageCode } from './data/knowledgeBase';

export type AppPage =
  | 'landing'
  | 'overview'
  | 'assistant'
  | 'apply'
  | 'applications'
  | 'documents'
  | 'support'
  | 'officer'
  | 'analytics'
  | 'profile';

export type ApplicationStatus =
  | 'Draft'
  | 'Submitted (Demo)'
  | 'Under Review (Demo)'
  | 'More Information Required (Demo)';

export type OccupationType =
  | 'salaried'
  | 'self_employed'
  | 'agriculture'
  | 'daily_wage'
  | 'student_dependent'
  | 'retired';

export type CertificatePurpose =
  | 'education'
  | 'scholarship'
  | 'welfare_preview'
  | 'general_record';

export interface DocumentUploadState {
  categoryId: string;
  uploaded: boolean;
  simulatedFileName?: string;
  uploadedAt?: string;
}

export interface DemoApplication {
  id: string;
  referenceNumber: string;
  serviceId: string;
  status: ApplicationStatus;
  applicantName: string;
  district: string;
  wardOrBlock: string;
  contactPlaceholder: string;
  yearsAtAddress: number | null;
  householdSize: number | null;
  occupation: OccupationType | '';
  annualIncome: number | null;
  purpose: CertificatePurpose | '';
  documents: Record<string, DocumentUploadState>;
  officerNotes: string;
  createdAt: string;
  updatedAt: string;
  isSimulated: true;
}

export interface WizardDraft {
  editingAppId: string | null;
  currentStep: number;
  applicantName: string;
  district: string;
  wardOrBlock: string;
  contactPlaceholder: string;
  yearsAtAddress: string;
  householdSize: string;
  occupation: OccupationType | '';
  annualIncome: string;
  purpose: CertificatePurpose | '';
  documents: Record<string, DocumentUploadState>;
}

export interface DemoNotification {
  id: string;
  type: 'status_updated' | 'submitted' | 'info_needed' | 'welcome';
  referenceNumber?: string;
  status?: ApplicationStatus;
  timestamp: string;
  read: boolean;
}

export interface DemoProfile {
  displayName: string;
  demoAccountId: string;
  district: string;
  contactPlaceholder: string;
  avatarUrl: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  language: LanguageCode;
  isError?: boolean;
}

export type SampleIncomeBracket =
  | 'not_evaluated'
  | 'priority_sample'
  | 'standard_sample'
  | 'above_sample_ceiling';

export type SampleEligibilityVerdict =
  | 'incomplete_info'
  | 'meets_sample_rules'
  | 'review_needed_sample';

export interface DeterministicEvaluation {
  completenessPercent: number;
  completedCount: number;
  totalChecks: number;
  missingFieldKeys: string[];
  missingDocIds: string[];
  isComplete: boolean;
  residencyRulePassed: boolean | null;
  householdRulePassed: boolean | null;
  incomeBracket: SampleIncomeBracket;
  verdict: SampleEligibilityVerdict;
}
