import type {
  DemoApplication,
  DeterministicEvaluation,
  DocumentUploadState,
  SampleEligibilityVerdict,
  SampleIncomeBracket,
  WizardDraft,
} from '../types';

export const SAMPLE_PRIORITY_INCOME_LIMIT = 300000;
export const SAMPLE_STANDARD_INCOME_LIMIT = 800000;
export const SAMPLE_MIN_RESIDENCY_YEARS = 1;

export const REQUIRED_INCOME_DOC_IDS = [
  'address_proof',
  'income_declaration',
  'self_declaration',
] as const;

export interface EvaluatableInput {
  applicantName: string;
  district: string;
  yearsAtAddress: number | null;
  householdSize: number | null;
  occupation: string;
  annualIncome: number | null;
  purpose: string;
  documents: Record<string, DocumentUploadState>;
}

export function parseNullableNumber(value: string): number | null {
  const trimmed = value.trim();
  if (trimmed === '') return null;
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed) || parsed < 0) return null;
  return parsed;
}

export function draftToEvaluatable(draft: WizardDraft): EvaluatableInput {
  return {
    applicantName: draft.applicantName,
    district: draft.district,
    yearsAtAddress: parseNullableNumber(draft.yearsAtAddress),
    householdSize: parseNullableNumber(draft.householdSize),
    occupation: draft.occupation,
    annualIncome: parseNullableNumber(draft.annualIncome),
    purpose: draft.purpose,
    documents: draft.documents,
  };
}

export function appToEvaluatable(app: DemoApplication): EvaluatableInput {
  return {
    applicantName: app.applicantName,
    district: app.district,
    yearsAtAddress: app.yearsAtAddress,
    householdSize: app.householdSize,
    occupation: app.occupation,
    annualIncome: app.annualIncome,
    purpose: app.purpose,
    documents: app.documents,
  };
}

export function evaluateApplication(input: EvaluatableInput): DeterministicEvaluation {
  const missingFieldKeys: string[] = [];
  const missingDocIds: string[] = [];

  if (!input.applicantName.trim()) missingFieldKeys.push('applicantName');
  if (!input.district.trim()) missingFieldKeys.push('district');
  if (input.yearsAtAddress === null || input.yearsAtAddress < 0) {
    missingFieldKeys.push('yearsAtAddress');
  }
  if (input.householdSize === null || input.householdSize < 1) {
    missingFieldKeys.push('householdSize');
  }
  if (!input.occupation.trim()) missingFieldKeys.push('occupation');
  if (input.annualIncome === null || input.annualIncome < 0) {
    missingFieldKeys.push('annualIncome');
  }
  if (!input.purpose.trim()) missingFieldKeys.push('purpose');

  for (const docId of REQUIRED_INCOME_DOC_IDS) {
    if (!input.documents[docId]?.uploaded) {
      missingDocIds.push(docId);
    }
  }

  const totalChecks = 7 + REQUIRED_INCOME_DOC_IDS.length;
  const completedCount = totalChecks - missingFieldKeys.length - missingDocIds.length;
  const completenessPercent = Math.round((completedCount / totalChecks) * 100);
  const isComplete = missingFieldKeys.length === 0 && missingDocIds.length === 0;

  const residencyRulePassed =
    input.yearsAtAddress === null
      ? null
      : input.yearsAtAddress >= SAMPLE_MIN_RESIDENCY_YEARS;

  const householdRulePassed =
    input.householdSize === null ? null : input.householdSize >= 1;

  let incomeBracket: SampleIncomeBracket = 'not_evaluated';
  if (input.annualIncome !== null) {
    if (input.annualIncome <= SAMPLE_PRIORITY_INCOME_LIMIT) {
      incomeBracket = 'priority_sample';
    } else if (input.annualIncome <= SAMPLE_STANDARD_INCOME_LIMIT) {
      incomeBracket = 'standard_sample';
    } else {
      incomeBracket = 'above_sample_ceiling';
    }
  }

  let verdict: SampleEligibilityVerdict;
  if (!isComplete) {
    verdict = 'incomplete_info';
  } else if (
    residencyRulePassed === true &&
    householdRulePassed === true &&
    (incomeBracket === 'priority_sample' || incomeBracket === 'standard_sample')
  ) {
    verdict = 'meets_sample_rules';
  } else {
    verdict = 'review_needed_sample';
  }

  return {
    completenessPercent,
    completedCount,
    totalChecks,
    missingFieldKeys,
    missingDocIds,
    isComplete,
    residencyRulePassed,
    householdRulePassed,
    incomeBracket,
    verdict,
  };
}

export function formatINR(amount: number | null): string {
  if (amount === null || !Number.isFinite(amount)) return '—';
  return `₹${amount.toLocaleString('en-IN')}`;
}
