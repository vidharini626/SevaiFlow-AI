import type {
  DemoApplication,
  DemoNotification,
  DemoProfile,
  DocumentUploadState,
  WizardDraft,
} from '../types';

export const DEFAULT_DEMO_PROFILE: DemoProfile = {
  displayName: 'Ananya Ramanathan',
  demoAccountId: 'DEMO-CITIZEN-042',
  district: 'Chennai Sample Zone (Fictional)',
  contactPlaceholder: 'ananya.demo@example.test',
  avatarUrl: '/src/assets/images/avatar_demo_citizen_1796653089282.jpg',
};

export function createEmptyDocumentMap(): Record<string, DocumentUploadState> {
  return {
    address_proof: { categoryId: 'address_proof', uploaded: false },
    income_declaration: { categoryId: 'income_declaration', uploaded: false },
    self_declaration: { categoryId: 'self_declaration', uploaded: false },
    applicant_photo: { categoryId: 'applicant_photo', uploaded: false },
  };
}

export function createInitialWizardDraft(): WizardDraft {
  return {
    editingAppId: null,
    currentStep: 1,
    applicantName: '',
    district: '',
    wardOrBlock: '',
    contactPlaceholder: '',
    yearsAtAddress: '',
    householdSize: '',
    occupation: '',
    annualIncome: '',
    purpose: '',
    documents: createEmptyDocumentMap(),
  };
}

export function createFictionalSampleDraft(): WizardDraft {
  const now = new Date().toISOString();
  return {
    editingAppId: null,
    currentStep: 1,
    applicantName: 'Ananya Ramanathan (Fictional Sample)',
    district: 'Chennai Sample Zone',
    wardOrBlock: 'Ward 14 — Sample North Block',
    contactPlaceholder: 'ananya.demo@example.test',
    yearsAtAddress: '4',
    householdSize: '4',
    occupation: 'salaried',
    annualIncome: '265000',
    purpose: 'scholarship',
    documents: {
      address_proof: {
        categoryId: 'address_proof',
        uploaded: true,
        simulatedFileName: 'sample_utility_note_placeholder.pdf',
        uploadedAt: now,
      },
      income_declaration: {
        categoryId: 'income_declaration',
        uploaded: true,
        simulatedFileName: 'sample_income_summary_placeholder.pdf',
        uploadedAt: now,
      },
      self_declaration: {
        categoryId: 'self_declaration',
        uploaded: true,
        simulatedFileName: 'sample_household_declaration.pdf',
        uploadedAt: now,
      },
      applicant_photo: {
        categoryId: 'applicant_photo',
        uploaded: false,
      },
    },
  };
}

export const INITIAL_DEMO_APPLICATIONS: DemoApplication[] = [
  {
    id: 'demo-app-1042',
    referenceNumber: 'SF-DEMO-2026-1042',
    serviceId: 'income_certificate',
    status: 'Under Review (Demo)',
    applicantName: 'Ananya Ramanathan',
    district: 'Chennai Sample Zone',
    wardOrBlock: 'Ward 14 — Sample North Block',
    contactPlaceholder: 'ananya.demo@example.test',
    yearsAtAddress: 5,
    householdSize: 4,
    occupation: 'salaried',
    annualIncome: 240000,
    purpose: 'scholarship',
    documents: {
      address_proof: {
        categoryId: 'address_proof',
        uploaded: true,
        simulatedFileName: 'sample_address_placeholder.pdf',
        uploadedAt: '2026-12-02T09:15:00.000Z',
      },
      income_declaration: {
        categoryId: 'income_declaration',
        uploaded: true,
        simulatedFileName: 'sample_income_placeholder.pdf',
        uploadedAt: '2026-12-02T09:18:00.000Z',
      },
      self_declaration: {
        categoryId: 'self_declaration',
        uploaded: true,
        simulatedFileName: 'sample_self_declaration.pdf',
        uploadedAt: '2026-12-02T09:20:00.000Z',
      },
      applicant_photo: {
        categoryId: 'applicant_photo',
        uploaded: true,
        simulatedFileName: 'sample_photo_slot.jpg',
        uploadedAt: '2026-12-02T09:21:00.000Z',
      },
    },
    officerNotes:
      'Simulated review note: All sample categories marked present. Awaiting final simulated verification.',
    createdAt: '2026-12-02T09:25:00.000Z',
    updatedAt: '2026-12-04T11:10:00.000Z',
    isSimulated: true,
  },
  {
    id: 'demo-app-1087',
    referenceNumber: 'SF-DEMO-2026-1087',
    serviceId: 'income_certificate',
    status: 'More Information Required (Demo)',
    applicantName: 'Karthik Subramanian',
    district: 'Madurai Sample Zone',
    wardOrBlock: 'Block 07 — Sample East',
    contactPlaceholder: 'karthik.demo@example.test',
    yearsAtAddress: 3,
    householdSize: 3,
    occupation: 'self_employed',
    annualIncome: 380000,
    purpose: 'education',
    documents: {
      address_proof: {
        categoryId: 'address_proof',
        uploaded: true,
        simulatedFileName: 'sample_rental_note.pdf',
        uploadedAt: '2026-12-03T14:00:00.000Z',
      },
      income_declaration: {
        categoryId: 'income_declaration',
        uploaded: false,
      },
      self_declaration: {
        categoryId: 'self_declaration',
        uploaded: true,
        simulatedFileName: 'sample_declaration_sheet.pdf',
        uploadedAt: '2026-12-03T14:04:00.000Z',
      },
      applicant_photo: {
        categoryId: 'applicant_photo',
        uploaded: false,
      },
    },
    officerNotes:
      'Simulated officer request: Sample Income Proof Category is not yet marked uploaded.',
    createdAt: '2026-12-03T14:10:00.000Z',
    updatedAt: '2026-12-05T16:30:00.000Z',
    isSimulated: true,
  },
  {
    id: 'demo-app-1103',
    referenceNumber: 'SF-DEMO-2026-1103',
    serviceId: 'income_certificate',
    status: 'Submitted (Demo)',
    applicantName: 'Meera Nair',
    district: 'Jaipur Sample Zone',
    wardOrBlock: 'Ward 22 — Sample Central',
    contactPlaceholder: 'meera.demo@example.test',
    yearsAtAddress: 6,
    householdSize: 5,
    occupation: 'agriculture',
    annualIncome: 195000,
    purpose: 'welfare_preview',
    documents: {
      address_proof: {
        categoryId: 'address_proof',
        uploaded: true,
        simulatedFileName: 'sample_residence_slip.pdf',
        uploadedAt: '2026-12-05T08:40:00.000Z',
      },
      income_declaration: {
        categoryId: 'income_declaration',
        uploaded: true,
        simulatedFileName: 'sample_earnings_note.pdf',
        uploadedAt: '2026-12-05T08:42:00.000Z',
      },
      self_declaration: {
        categoryId: 'self_declaration',
        uploaded: true,
        simulatedFileName: 'sample_household_note.pdf',
        uploadedAt: '2026-12-05T08:45:00.000Z',
      },
      applicant_photo: {
        categoryId: 'applicant_photo',
        uploaded: true,
        simulatedFileName: 'sample_avatar_slot.jpg',
        uploadedAt: '2026-12-05T08:46:00.000Z',
      },
    },
    officerNotes: 'Simulated submission received in demo queue.',
    createdAt: '2026-12-05T08:50:00.000Z',
    updatedAt: '2026-12-05T08:50:00.000Z',
    isSimulated: true,
  },
  {
    id: 'demo-app-1129',
    referenceNumber: 'SF-DEMO-2026-1129',
    serviceId: 'income_certificate',
    status: 'Draft',
    applicantName: 'Rajesh Verma',
    district: 'Pune Sample Zone',
    wardOrBlock: 'Ward 05 — Sample West',
    contactPlaceholder: 'rajesh.demo@example.test',
    yearsAtAddress: 2,
    householdSize: 4,
    occupation: 'daily_wage',
    annualIncome: null,
    purpose: '',
    documents: {
      address_proof: {
        categoryId: 'address_proof',
        uploaded: true,
        simulatedFileName: 'sample_address_draft.pdf',
        uploadedAt: '2026-12-06T10:15:00.000Z',
      },
      income_declaration: {
        categoryId: 'income_declaration',
        uploaded: false,
      },
      self_declaration: {
        categoryId: 'self_declaration',
        uploaded: false,
      },
      applicant_photo: {
        categoryId: 'applicant_photo',
        uploaded: false,
      },
    },
    officerNotes: '',
    createdAt: '2026-12-06T10:20:00.000Z',
    updatedAt: '2026-12-06T10:20:00.000Z',
    isSimulated: true,
  },
];

export const INITIAL_DEMO_NOTIFICATIONS: DemoNotification[] = [
  {
    id: 'notif-1',
    type: 'info_needed',
    referenceNumber: 'SF-DEMO-2026-1087',
    status: 'More Information Required (Demo)',
    timestamp: '2026-12-05T16:30:00.000Z',
    read: false,
  },
  {
    id: 'notif-2',
    type: 'status_updated',
    referenceNumber: 'SF-DEMO-2026-1042',
    status: 'Under Review (Demo)',
    timestamp: '2026-12-04T11:10:00.000Z',
    read: false,
  },
  {
    id: 'notif-3',
    type: 'welcome',
    timestamp: '2026-12-01T09:00:00.000Z',
    read: true,
  },
];

export function generateDemoReferenceNumber(existing: DemoApplication[]): string {
  const existingSet = new Set(existing.map((a) => a.referenceNumber));
  let attempt = 0;
  while (attempt < 50) {
    const num = Math.floor(1200 + Math.random() * 8700);
    const ref = `SF-DEMO-2026-${num}`;
    if (!existingSet.has(ref)) return ref;
    attempt++;
  }
  return `SF-DEMO-2026-${Date.now().toString().slice(-4)}`;
}
