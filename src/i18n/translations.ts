import type { LanguageCode } from '../data/knowledgeBase';
import type {
  ApplicationStatus,
  CertificatePurpose,
  OccupationType,
  SampleEligibilityVerdict,
  SampleIncomeBracket,
} from '../types';

export interface TranslationBundle {
  brand: {
    name: string;
    tagline: string;
    prototypeShort: string;
    helplineButton: string;
    helplineTitle: string;
    helplineSubtitle: string;
    helplinePlaceholderLabel: string;
    helplinePlaceholderValue: string;
    helplineNotEmergency: string;
    helplineReplaceHint: string;
    openHelpSupport: string;
    close: string;
  };
  nav: {
    landing: string;
    overview: string;
    assistant: string;
    apply: string;
    applications: string;
    documents: string;
    support: string;
    officer: string;
    analytics: string;
    profile: string;
    citizenSection: string;
    officeSection: string;
    backToHome: string;
    openMenu: string;
    closeMenu: string;
  };
  profileMenu: {
    demoCitizen: string;
    accountId: string;
    languagePreference: string;
    viewProfile: string;
    resetDemo: string;
    resetConfirmTitle: string;
    resetConfirmBody: string;
    resetConfirmAction: string;
    cancel: string;
    resetSuccess: string;
  };
  landing: {
    heroKicker: string;
    heroHeadline: string;
    heroSubcopy: string;
    getStarted: string;
    tryAssistant: string;
    exploreOfficer: string;
    navServices: string;
    navHowItWorks: string;
    navTrust: string;
    navFaq: string;
    servicesHeading: string;
    servicesSub: string;
    startDemoWizard: string;
    askAboutService: string;
    sampleGuideOnly: string;
    howHeading: string;
    howSub: string;
    howSteps: Array<{ number: string; title: string; body: string }>;
    trustHeading: string;
    trustSub: string;
    trustPoints: Array<{ title: string; body: string }>;
    faqHeading: string;
    faqSub: string;
    faqs: Array<{ q: string; a: string }>;
    footerBuiltFor: string;
    footerLinks: string;
    footerDisclaimerHeading: string;
  };
  dashboard: {
    welcomePrefix: string;
    welcomeSub: string;
    startNewApplication: string;
    askAiAssistant: string;
    statTotal: string;
    statInProgress: string;
    statActionNeeded: string;
    statAvgCompleteness: string;
    recentTitle: string;
    viewAll: string;
    emptyRecent: string;
    quickActionsTitle: string;
    quickApplyTitle: string;
    quickApplyDesc: string;
    quickAssistantTitle: string;
    quickAssistantDesc: string;
    quickDocsTitle: string;
    quickDocsDesc: string;
    quickOfficerTitle: string;
    quickOfficerDesc: string;
    notificationsTitle: string;
    markAllRead: string;
    noNotifications: string;
    notifInfoNeeded: string;
    notifStatusUpdated: string;
    notifSubmitted: string;
    notifWelcome: string;
    guidanceTitle: string;
    guidanceItems: Array<{ title: string; desc: string }>;
    helpfulLinksTitle: string;
    helpfulLinkDisclaimer: string;
  };
  assistant: {
    title: string;
    subtitle: string;
    groundingNotice: string;
    clearChat: string;
    welcomeMessage: string;
    suggestedHeading: string;
    suggestedPrompts: string[];
    inputPlaceholder: string;
    send: string;
    sending: string;
    youLabel: string;
    assistantLabel: string;
    retry: string;
    errorGeneric: string;
  };
  wizard: {
    title: string;
    subtitle: string;
    privacyBannerTitle: string;
    privacyBannerBody: string;
    loadSampleBtn: string;
    clearFormBtn: string;
    editingDraftNotice: string;
    steps: [string, string, string, string];
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    step4Title: string;
    step4Desc: string;
    fields: {
      applicantName: string;
      applicantNamePlaceholder: string;
      district: string;
      districtPlaceholder: string;
      wardOrBlock: string;
      wardOrBlockPlaceholder: string;
      contactPlaceholder: string;
      contactPlaceholderHint: string;
      yearsAtAddress: string;
      yearsAtAddressHint: string;
      householdSize: string;
      occupation: string;
      selectOption: string;
      annualIncome: string;
      annualIncomeHint: string;
      purpose: string;
    };
    validation: {
      applicantNameRequired: string;
      districtRequired: string;
      yearsInvalid: string;
      householdInvalid: string;
      occupationRequired: string;
      incomeInvalid: string;
      purposeRequired: string;
      fixErrorsBanner: string;
    };
    back: string;
    next: string;
    saveDraft: string;
    submitDemo: string;
    draftSavedToast: string;
    confirmTitle: string;
    confirmSubtitle: string;
    referenceLabel: string;
    viewInTracker: string;
    startAnother: string;
    liveCheckerTitle: string;
  };
  checker: {
    sectionTitle: string;
    simulatedDisclaimer: string;
    completenessHeading: string;
    completenessNote: string;
    missingInfoHeading: string;
    allInfoComplete: string;
    sampleRulesHeading: string;
    sampleRulesSub: string;
    ruleResidency: string;
    ruleResidencyPass: string;
    ruleResidencyFail: string;
    ruleResidencyPending: string;
    ruleIncome: string;
    ruleHousehold: string;
    ruleHouseholdPass: string;
    ruleHouseholdFail: string;
    ruleHouseholdPending: string;
    verdicts: Record<SampleEligibilityVerdict, { label: string; detail: string }>;
    incomeBrackets: Record<SampleIncomeBracket, string>;
    fieldLabels: Record<string, string>;
  };
  documents: {
    title: string;
    subtitle: string;
    safetyNotice: string;
    linkedAppLabel: string;
    standaloneMode: string;
    requiredLabel: string;
    optionalLabel: string;
    uploadedState: string;
    notUploadedState: string;
    simulateUpload: string;
    replaceSimulated: string;
    removeSimulated: string;
    fileLabel: string;
    summaryReady: string;
    ofRequired: string;
  };
  tracker: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allStatuses: string;
    emptyTitle: string;
    emptyBody: string;
    startFirst: string;
    refColumn: string;
    applicantColumn: string;
    statusColumn: string;
    completenessColumn: string;
    updatedColumn: string;
    actionsColumn: string;
    inspectBtn: string;
    resumeDraftBtn: string;
    simulatedTag: string;
    detailTitle: string;
    timelineHeading: string;
    officerRemarksHeading: string;
    noRemarks: string;
    householdSummary: string;
    documentsSummary: string;
  };
  officer: {
    title: string;
    subtitle: string;
    simulatedBanner: string;
    searchPlaceholder: string;
    filterAll: string;
    filterIncomplete: string;
    filterComplete: string;
    queueHeading: string;
    emptyQueue: string;
    selectPrompt: string;
    detailHeading: string;
    updateStatusHeading: string;
    statusLabel: string;
    remarksLabel: string;
    remarksPlaceholder: string;
    saveDecisionBtn: string;
    updatedSuccess: string;
    missingItemsLabel: string;
    noMissingItems: string;
  };
  analytics: {
    title: string;
    subtitle: string;
    simulatedNote: string;
    totalRecords: string;
    avgCompleteness: string;
    readyForReview: string;
    needsMoreInfo: string;
    statusBreakdownTitle: string;
    completenessDistributionTitle: string;
    sampleEligibilityBreakdownTitle: string;
    bucketComplete: string;
    bucketPartial: string;
    bucketEarly: string;
    recordsUnit: string;
    emptyAnalytics: string;
    liveCalculationNote: string;
  };
  support: {
    title: string;
    subtitle: string;
    helplineCardTitle: string;
    helplineCardDesc: string;
    officeHoursTitle: string;
    officeHoursValue: string;
    guideTopicsTitle: string;
    guideTopics: Array<{ title: string; body: string }>;
    askAssistantCta: string;
  };
  profile: {
    title: string;
    subtitle: string;
    demoIdentityHeading: string;
    displayNameLabel: string;
    accountIdLabel: string;
    districtLabel: string;
    contactLabel: string;
    languageSectionTitle: string;
    languageSectionDesc: string;
    dataControlTitle: string;
    dataControlDesc: string;
    resetBtn: string;
    storedAppsCount: string;
  };
  statuses: Record<ApplicationStatus, string>;
  occupations: Record<OccupationType, string>;
  purposes: Record<CertificatePurpose, string>;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  en: {
    brand: {
      name: 'SevaiFlow AI',
      tagline: 'Government services, made simpler.',
      prototypeShort: 'Educational Prototype — Simulated Demo Data',
      helplineButton: 'DEMO HELPLINE NUMBER',
      helplineTitle: 'Demo Helpline & Support Placeholder',
      helplineSubtitle: 'Sample citizen support contact for prototype demonstration',
      helplinePlaceholderLabel: 'DEMO HELPLINE NUMBER (PLACEHOLDER)',
      helplinePlaceholderValue: '0000-000-0000',
      helplineNotEmergency:
        'This is a placeholder number for an educational prototype. It is NOT a real government helpline or an emergency service.',
      helplineReplaceHint:
        'Administrators can replace this placeholder with a verified official helpline number before any public deployment.',
      openHelpSupport: 'Open Help & Support',
      close: 'Close',
    },
    nav: {
      landing: 'Home',
      overview: 'Overview',
      assistant: 'AI Citizen Assistant',
      apply: 'Apply for a Service',
      applications: 'My Applications',
      documents: 'Document Checklist',
      support: 'Help & Support',
      officer: 'Officer Dashboard',
      analytics: 'Analytics',
      profile: 'Profile',
      citizenSection: 'Citizen Workspace',
      officeSection: 'Office & Insights (Demo)',
      backToHome: 'Public Overview Page',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    profileMenu: {
      demoCitizen: 'Demo Citizen Profile',
      accountId: 'Demo ID',
      languagePreference: 'Interface Language',
      viewProfile: 'Profile & Settings',
      resetDemo: 'Reset Demo Data / Sign Out',
      resetConfirmTitle: 'Reset all demo data?',
      resetConfirmBody:
        'This restores the initial fictional sample applications, clears drafts and chat history, and resets simulated document uploads in this browser.',
      resetConfirmAction: 'Reset Demo Data',
      cancel: 'Cancel',
      resetSuccess: 'Demo workspace restored to initial fictional sample records.',
    },
    landing: {
      heroKicker: 'Civic Service Guidance Prototype · English, தமிழ், हिन्दी',
      heroHeadline: 'Government services, made simpler.',
      heroSubcopy:
        'Understand public service steps in plain language, check fictional sample eligibility rules, prepare complete application details, and explore an officer review workspace — all in one accessible multilingual platform.',
      getStarted: 'Get Started',
      tryAssistant: 'Ask AI Citizen Assistant',
      exploreOfficer: 'Explore Officer Demo',
      navServices: 'Services',
      navHowItWorks: 'How It Works',
      navTrust: 'Trust & Safety',
      navFaq: 'FAQ',
      servicesHeading: 'Guided public service modules',
      servicesSub:
        'Start with our complete interactive Income Certificate practice wizard or explore sample guidance for common citizen services.',
      startDemoWizard: 'Start Demo Application',
      askAboutService: 'Ask Assistant',
      sampleGuideOnly: 'Sample Overview Guide',
      howHeading: 'How SevaiFlow AI simplifies preparation',
      howSub:
        'A transparent four-step workflow designed to reduce missing paperwork and confusion before citizens visit an official office.',
      howSteps: [
        {
          number: '01.',
          title: 'Ask in your preferred language',
          body: 'Switch seamlessly between English, Tamil, and Hindi. Ask the grounded AI assistant about sample steps and required document categories.',
        },
        {
          number: '02.',
          title: 'Prepare details step by step',
          body: 'Complete the guided demo Income Certificate form with clear validation, plain-language instructions, and fictional sample inputs.',
        },
        {
          number: '03.',
          title: 'Separate completeness from eligibility',
          body: 'Deterministic checks highlight missing fields and document categories separately from fictional sample eligibility criteria.',
        },
        {
          number: '04.',
          title: 'Track and test office review',
          body: 'Receive a unique demo reference number saved in your browser and inspect how an officer updates application status in the Officer Dashboard.',
        },
      ],
      trustHeading: 'Built for transparency and citizen safety',
      trustSub:
        'Clear boundaries between educational simulation and official government processes protect citizens from misinformation.',
      trustPoints: [
        {
          title: 'Strictly Grounded AI Guidance',
          body: 'The AI Citizen Assistant only references the sample service guides inside this app and clearly states when official verification is required.',
        },
        {
          title: 'Deterministic Sample Rule Checks',
          body: 'Completeness and sample income/residency checks run on transparent, predictable code — never unpredictable AI guesses or official claims.',
        },
        {
          title: 'No Sensitive Personal Documents',
          body: 'SevaiFlow AI never asks for Aadhaar numbers, bank accounts, or real identity documents. All checklist uploads are safely simulated.',
        },
        {
          title: 'Browser-Local Demo Persistence',
          body: 'All sample applications and status changes stay in your browser localStorage and can be reset to the initial fictional dataset anytime.',
        },
      ],
      faqHeading: 'Frequently asked questions',
      faqSub: 'Clear answers about how this prototype works and what it does not do.',
      faqs: [
        {
          q: 'Is SevaiFlow AI an official government website?',
          a: 'No. SevaiFlow AI is an independent educational prototype created for problem statement B2 (AI for the government office). No real application is submitted, verified, or approved.',
        },
        {
          q: 'Should I enter my real Aadhaar number, bank details, or upload real IDs?',
          a: 'Never. Please use fictional sample information only. The document checklist simulates upload states without storing real identity files.',
        },
        {
          q: 'Does switching between English, Tamil, and Hindi erase my form entries?',
          a: 'No. All form inputs, demo applications, and preferences are preserved when you switch languages in the header.',
        },
        {
          q: 'How are the eligibility and completeness percentages calculated?',
          a: 'They are computed deterministically from your entered sample fields and checklist items against clearly labelled fictional sample rules. They are not official determinations.',
        },
      ],
      footerBuiltFor: 'Independent educational civic-tech prototype (Problem Statement B2).',
      footerLinks: 'Quick Navigation',
      footerDisclaimerHeading: 'Prototype Disclaimer',
    },
    dashboard: {
      welcomePrefix: 'Welcome back',
      welcomeSub:
        'Review your simulated applications, prepare documents, or ask the multilingual AI Citizen Assistant for plain-language guidance.',
      startNewApplication: 'Apply for a Service',
      askAiAssistant: 'Ask AI Assistant',
      statTotal: 'Demo Applications',
      statInProgress: 'Submitted & Under Review',
      statActionNeeded: 'More Info Required',
      statAvgCompleteness: 'Average Completeness',
      recentTitle: 'Recent demo applications',
      viewAll: 'View all applications',
      emptyRecent: 'No demo applications stored yet. Start a guided practice application to generate a demo reference number.',
      quickActionsTitle: 'Quick actions',
      quickApplyTitle: 'Income Certificate Wizard',
      quickApplyDesc: 'Guided 4-step demo form with live completeness checks.',
      quickAssistantTitle: 'AI Citizen Assistant',
      quickAssistantDesc: 'Plain-language answers in English, Tamil, or Hindi.',
      quickDocsTitle: 'Document Checklist',
      quickDocsDesc: 'Review required sample categories and simulate uploads.',
      quickOfficerTitle: 'Officer Dashboard (Demo)',
      quickOfficerDesc: 'Inspect simulated queue and update demo review statuses.',
      notificationsTitle: 'Recent updates (Demo)',
      markAllRead: 'Mark all read',
      noNotifications: 'You are all caught up on simulated application updates.',
      notifInfoNeeded: 'More simulated information requested for',
      notifStatusUpdated: 'Demo status updated for',
      notifSubmitted: 'Demo application submitted with reference',
      notifWelcome: 'Welcome to SevaiFlow AI. Fictional demo records are ready to explore.',
      guidanceTitle: 'Preparation checklist tips',
      guidanceItems: [
        {
          title: 'Check completeness before submitting',
          desc: 'Use the live deterministic checker in the wizard to spot missing fields and sample document categories early.',
        },
        {
          title: 'Use fictional details only',
          desc: 'Do not enter real Aadhaar numbers, bank accounts, or upload real personal documents in this prototype.',
        },
        {
          title: 'Verify official requirements externally',
          desc: 'Always confirm real eligibility thresholds and fees on verified official government portals.',
        },
      ],
      helpfulLinksTitle: 'Helpful demo links',
      helpfulLinkDisclaimer: 'Simulated guidance links inside SevaiFlow AI',
    },
    assistant: {
      title: 'AI Citizen Assistant',
      subtitle:
        'Ask questions in English, தமிழ், or हिन्दी about sample service steps, fictional eligibility rules, and document preparation.',
      groundingNotice:
        'Grounded strictly in SevaiFlow AI sample guides. This assistant admits when details are unknown and never invents official laws or guarantees approval.',
      clearChat: 'Clear conversation',
      welcomeMessage:
        'Hello! I am the SevaiFlow AI Citizen Assistant. I can explain our sample Income Certificate steps, fictional sample eligibility rules, and simulated document categories in simple language. Remember, this is an independent educational prototype — please do not share real Aadhaar or bank details. How can I help you prepare today?',
      suggestedHeading: 'Suggested questions',
      suggestedPrompts: [
        'What are the steps to prepare the demo Income Certificate application?',
        'What are the fictional sample income thresholds in this prototype?',
        'Which sample document categories are required for 100% completeness?',
        'How does the Officer Dashboard update a demo application status?',
      ],
      inputPlaceholder: 'Ask about sample steps, required document categories, or demo tracking...',
      send: 'Send',
      sending: 'Thinking...',
      youLabel: 'You',
      assistantLabel: 'SevaiFlow Assistant',
      retry: 'Try again',
      errorGeneric: 'Could not reach the assistant service. Please try again.',
    },
    wizard: {
      title: 'Apply for a Service — Income Certificate (Demo)',
      subtitle:
        'Complete this guided 4-step practice form using fictional applicant details to see live completeness and sample rule checks.',
      privacyBannerTitle: 'Educational Simulation Notice',
      privacyBannerBody:
        'Do not enter Aadhaar numbers, bank details, or upload real identity documents. Use fictional sample information only.',
      loadSampleBtn: 'Fill Fictional Sample',
      clearFormBtn: 'Clear Form',
      editingDraftNotice: 'Resuming saved demo application:',
      steps: [
        'Applicant Details',
        'Household & Income',
        'Sample Documents',
        'Review & Confirm',
      ],
      step1Title: '01. Fictional Applicant & Address Details',
      step1Desc: 'Provide fictional citizen contact and local residence duration for simulation.',
      step2Title: '02. Simulated Household & Income Information',
      step2Desc: 'Enter sample household size, occupation group, and declared annual income.',
      step3Title: '03. Simulated Supporting Document Categories',
      step3Desc:
        'Toggle simulated upload states below to test how missing attachments affect completeness. No real files are stored.',
      step4Title: '04. Final Review & Deterministic Check',
      step4Desc:
        'Verify your fictional entries and review the separation between completeness and fictional sample rule checks before generating a demo reference.',
      fields: {
        applicantName: 'Fictional Applicant Full Name',
        applicantNamePlaceholder: 'e.g., Ananya Ramanathan (Sample)',
        district: 'Sample District / Zone',
        districtPlaceholder: 'e.g., Chennai Sample Zone',
        wardOrBlock: 'Sample Ward or Block (Optional)',
        wardOrBlockPlaceholder: 'e.g., Ward 14 — Sample North Block',
        contactPlaceholder: 'Demo Contact Email or Placeholder (Optional)',
        contactPlaceholderHint: 'Use a fictional placeholder such as citizen.demo@example.test',
        yearsAtAddress: 'Years at Current Sample Address',
        yearsAtAddressHint: 'Fictional sample residency rule checks for 1 or more years.',
        householdSize: 'Household Members Count',
        occupation: 'Primary Occupation Category',
        selectOption: 'Select a category',
        annualIncome: 'Declared Annual Household Income (₹ INR)',
        annualIncomeHint: 'Used strictly for fictional sample threshold checks (₹3,00,000 priority / ₹8,00,000 standard).',
        purpose: 'Purpose of Sample Certificate',
      },
      validation: {
        applicantNameRequired: 'Please enter a fictional applicant name.',
        districtRequired: 'Please enter a sample district or zone.',
        yearsInvalid: 'Enter a valid number of years (0 or greater).',
        householdInvalid: 'Household size must be at least 1.',
        occupationRequired: 'Please choose an occupation category.',
        incomeInvalid: 'Enter a valid non-negative annual income amount.',
        purposeRequired: 'Please choose a purpose for the certificate.',
        fixErrorsBanner: 'Please review the highlighted fields before continuing.',
      },
      back: 'Back',
      next: 'Continue',
      saveDraft: 'Save as Draft',
      submitDemo: 'Submit Demo Application',
      draftSavedToast: 'Demo draft saved in browser localStorage.',
      confirmTitle: 'Demo Application Recorded',
      confirmSubtitle:
        'Your simulated application has been saved locally in this browser. No real government submission occurred.',
      referenceLabel: 'Demo Reference Number',
      viewInTracker: 'Track in My Applications',
      startAnother: 'Prepare Another Demo Form',
      liveCheckerTitle: 'Live Completeness & Sample Rule Check',
    },
    checker: {
      sectionTitle: 'Deterministic Eligibility & Completeness Check',
      simulatedDisclaimer:
        'Deterministic check against fictional sample rules only — never an official government decision.',
      completenessHeading: 'Information Completeness',
      completenessNote: 'Checks whether all required form fields and sample document categories are filled.',
      missingInfoHeading: 'Missing Information',
      allInfoComplete: 'All required sample fields and document categories are complete.',
      sampleRulesHeading: 'Fictional Sample Rule Evaluation',
      sampleRulesSub: 'Evaluated separately from missing information using fixed prototype rules.',
      ruleResidency: 'Sample Residency Rule (≥ 1 year)',
      ruleResidencyPass: 'Meets fictional ≥ 1 year sample guideline',
      ruleResidencyFail: 'Below fictional 1-year sample guideline',
      ruleResidencyPending: 'Awaiting years at address',
      ruleIncome: 'Sample Income Bracket Rule',
      ruleHousehold: 'Sample Household Entry Rule (≥ 1 member)',
      ruleHouseholdPass: 'Valid household count entered',
      ruleHouseholdFail: 'Household count must be at least 1',
      ruleHouseholdPending: 'Awaiting household count',
      verdicts: {
        incomplete_info: {
          label: 'Incomplete Information',
          detail:
            'Complete all missing fields and required sample document categories before sample eligibility rules can be fully finalized.',
        },
        meets_sample_rules: {
          label: 'Matches Fictional Sample Criteria',
          detail:
            'Your fictional entries meet the simulated prototype guidelines. Always verify official rules on a real government portal.',
        },
        review_needed_sample: {
          label: 'Outside Fictional Sample Criteria — Review Needed',
          detail:
            'All details are complete, but one or more entries fall outside the fictional sample thresholds (income > ₹8,00,000 or residency < 1 year).',
        },
      },
      incomeBrackets: {
        not_evaluated: 'Enter annual income to evaluate sample bracket',
        priority_sample: 'Within Sample Priority / Fee-Waiver Bracket (≤ ₹3,00,000)',
        standard_sample: 'Within Sample Standard Bracket (₹3,00,001 – ₹8,00,000)',
        above_sample_ceiling: 'Above Fictional Sample Ceiling (> ₹8,00,000)',
      },
      fieldLabels: {
        applicantName: 'Applicant Full Name',
        district: 'Sample District / Zone',
        yearsAtAddress: 'Years at Current Address',
        householdSize: 'Household Members Count',
        occupation: 'Occupation Category',
        annualIncome: 'Declared Annual Income',
        purpose: 'Certificate Purpose',
      },
    },
    documents: {
      title: 'Document Checklist (Simulated)',
      subtitle:
        'Review sample document categories required for the demo Income Certificate workflow and simulate upload readiness.',
      safetyNotice:
        'Simulated upload interaction only. Do not upload real Aadhaar cards, bank statements, or personal identity files — nothing is uploaded to any server.',
      linkedAppLabel: 'Updating checklist for',
      standaloneMode: 'Current Application Draft',
      requiredLabel: 'Required for 100% completeness',
      optionalLabel: 'Optional sample slot',
      uploadedState: 'Marked Uploaded (Simulated)',
      notUploadedState: 'Not Uploaded',
      simulateUpload: 'Simulate Upload',
      replaceSimulated: 'Update Sample File',
      removeSimulated: 'Remove',
      fileLabel: 'Simulated attachment',
      summaryReady: 'required sample categories marked ready',
      ofRequired: 'of',
    },
    tracker: {
      title: 'My Applications (Demo Tracker)',
      subtitle:
        'Track simulated reference numbers, inspect completeness breakdowns, and review officer demo remarks saved in your browser.',
      searchPlaceholder: 'Search by reference number, applicant, or district...',
      allStatuses: 'All Statuses',
      emptyTitle: 'No matching demo applications',
      emptyBody: 'Adjust your search filter or start a new demo application in the wizard.',
      startFirst: 'Start Demo Application',
      refColumn: 'Reference Number',
      applicantColumn: 'Applicant & Zone',
      statusColumn: 'Simulated Status',
      completenessColumn: 'Completeness',
      updatedColumn: 'Last Updated',
      actionsColumn: 'Actions',
      inspectBtn: 'Inspect Details',
      resumeDraftBtn: 'Resume Draft',
      simulatedTag: 'Simulated Demo Record',
      detailTitle: 'Simulated Application Record',
      timelineHeading: 'Demo Workflow Stage',
      officerRemarksHeading: 'Officer Demo Remarks',
      noRemarks: 'No simulated officer remarks recorded yet.',
      householdSummary: 'Fictional Applicant & Household Details',
      documentsSummary: 'Simulated Document Categories',
    },
    officer: {
      title: 'Officer Dashboard (Demo Role)',
      subtitle:
        'Explore how a public-service office reviews simulated citizen submissions, inspects missing information, and updates demo statuses.',
      simulatedBanner:
        'SIMULATED OFFICER VIEW — All records, verification notes, and status changes below are fictional prototype simulations stored locally.',
      searchPlaceholder: 'Filter queue by reference, name, or zone...',
      filterAll: 'All Records',
      filterIncomplete: 'Missing Info (<100%)',
      filterComplete: 'Complete (100%)',
      queueHeading: 'Simulated Application Queue',
      emptyQueue: 'No simulated applications match the current filters.',
      selectPrompt: 'Select a simulated application from the queue to inspect details and update status.',
      detailHeading: 'Simulated Case Inspector',
      updateStatusHeading: 'Update Demo Application Status',
      statusLabel: 'Simulated Status',
      remarksLabel: 'Simulated Officer Remarks',
      remarksPlaceholder: 'Add a clear note explaining missing sample items or next simulated step...',
      saveDecisionBtn: 'Save Demo Status Update',
      updatedSuccess: 'Demo status and remarks updated in localStorage.',
      missingItemsLabel: 'Detected Missing Information',
      noMissingItems: 'No missing required fields or sample document categories.',
    },
    analytics: {
      title: 'Prototype Analytics',
      subtitle:
        'Live metrics calculated directly from the simulated demo applications stored in your browser.',
      simulatedNote: 'All figures reflect local simulated demo records only — not live government statistics.',
      totalRecords: 'Total Demo Records',
      avgCompleteness: 'Average Completeness',
      readyForReview: '100% Complete Cases',
      needsMoreInfo: 'More Info Required',
      statusBreakdownTitle: 'Applications by Simulated Status',
      completenessDistributionTitle: 'Completeness Readiness Distribution',
      sampleEligibilityBreakdownTitle: 'Deterministic Sample Rule Breakdown',
      bucketComplete: 'Complete (100%)',
      bucketPartial: 'In Progress (60–99%)',
      bucketEarly: 'Early Draft (<60%)',
      recordsUnit: 'records',
      emptyAnalytics: 'No demo records available. Reset demo data or submit a practice application to view analytics.',
      liveCalculationNote: 'Metrics recalculate automatically when you submit applications, toggle checklist items, or update statuses in the Officer Dashboard.',
    },
    support: {
      title: 'Help & Support',
      subtitle:
        'Find prototype usage guidance, sample helpline placeholders, and safety reminders.',
      helplineCardTitle: 'Demo Helpline Placeholder',
      helplineCardDesc:
        'Below is a clearly marked placeholder for demonstration purposes. Replace with a verified official helpline before real-world deployment.',
      officeHoursTitle: 'Sample Service Hours (Placeholder)',
      officeHoursValue: 'Monday – Friday, 09:30 – 17:30 (Sample Placeholder)',
      guideTopicsTitle: 'Common guidance topics',
      guideTopics: [
        {
          title: 'How to prepare before visiting an official office',
          body: 'Use the Income Certificate wizard and Document Checklist to verify which categories of proof are typically needed, then check your local official portal for exact legal formats.',
        },
        {
          title: 'Why completeness and eligibility are shown separately',
          body: 'Missing paperwork is different from not meeting criteria. Separating them helps citizens fix missing items first instead of assuming ineligibility.',
        },
        {
          title: 'Switching languages without losing work',
          body: 'Select English, தமிழ், or हिन्दी in the global header at any point. Every form field, demo application, and chat session stays intact.',
        },
      ],
      askAssistantCta: 'Open AI Citizen Assistant',
    },
    profile: {
      title: 'Demo Profile & Preferences',
      subtitle: 'Manage your simulated citizen account details, interface language, and local prototype data.',
      demoIdentityHeading: 'Simulated Citizen Profile',
      displayNameLabel: 'Demo Display Name',
      accountIdLabel: 'Simulated Account ID',
      districtLabel: 'Default Sample Zone',
      contactLabel: 'Placeholder Contact',
      languageSectionTitle: 'Language Preference',
      languageSectionDesc: 'Immediately translates all navigation, forms, guidance, validation messages, and assistant responses.',
      dataControlTitle: 'Prototype Data Controls',
      dataControlDesc: 'All applications, checklists, and chat messages are stored locally in your browser. Reset anytime to restore the original fictional sample dataset.',
      resetBtn: 'Reset Demo Data',
      storedAppsCount: 'Stored demo applications in this browser',
    },
    statuses: {
      Draft: 'Draft',
      'Submitted (Demo)': 'Submitted (Demo)',
      'Under Review (Demo)': 'Under Review (Demo)',
      'More Information Required (Demo)': 'More Information Required (Demo)',
    },
    occupations: {
      salaried: 'Salaried Employee',
      self_employed: 'Self-Employed / Small Business',
      agriculture: 'Agriculture & Allied Work',
      daily_wage: 'Daily Wage / Informal Sector',
      student_dependent: 'Student / Dependent Household',
      retired: 'Retired / Pension Household',
    },
    purposes: {
      education: 'Higher Education / Admission',
      scholarship: 'Student Scholarship Guidance',
      welfare_preview: 'Welfare Scheme Preparation',
      general_record: 'General Sample Record',
    },
  },

  ta: {
    brand: {
      name: 'SevaiFlow AI',
      tagline: 'அரசு சேவைகள், இன்னும் எளிமையாக.',
      prototypeShort: 'கல்வி மாதிரி தளம் — உருவகப்படுத்தப்பட்ட தரவு',
      helplineButton: 'மாதிரி உதவி எண் (DEMO)',
      helplineTitle: 'மாதிரி உதவி எண் & ஆதரவு இடம்',
      helplineSubtitle: 'மாதிரி பயன்பாட்டிற்கான குடிமக்கள் உதவித் தொடர்பு இடம்',
      helplinePlaceholderLabel: 'மாதிரி உதவி எண் (DEMO HELPLINE PLACEHOLDER)',
      helplinePlaceholderValue: '0000-000-0000',
      helplineNotEmergency:
        'இது கல்வி மாதிரிக்கான மாதிரி எண் மட்டுமே. இது உண்மையான அரசு உதவி எண்ணோ அல்லது அவசர சேவையோ அல்ல.',
      helplineReplaceHint:
        'பொதுப் பயன்பாட்டிற்கு முன் நிர்வாகிகள் இதைச் சரிபார்க்கப்பட்ட அதிகாரப்பூர்வ உதவி எண்ணுடன் மாற்றலாம்.',
      openHelpSupport: 'உதவி & ஆதரவு பக்கத்தைத் திற',
      close: 'மூடு',
    },
    nav: {
      landing: 'முகப்பு',
      overview: 'மேலோட்டம்',
      assistant: 'AI குடிமக்கள் உதவியாளர்',
      apply: 'சேவைக்கு விண்ணப்பிக்கவும்',
      applications: 'எனது விண்ணப்பங்கள்',
      documents: 'ஆவணப் பட்டியல்',
      support: 'உதவி & ஆதரவு',
      officer: 'அதிகாரி முகப்பு (மாதிரி)',
      analytics: 'பகுப்பாய்வு',
      profile: 'சுயவிவரம்',
      citizenSection: 'குடிமக்கள் பணியிடம்',
      officeSection: 'அலுவலகம் & புள்ளிவிவரம் (மாதிரி)',
      backToHome: 'பொது முகப்புப் பக்கம்',
      openMenu: 'வழிசெலுத்தல் பட்டியலைத் திற',
      closeMenu: 'வழிசெலுத்தல் பட்டியலை மூடு',
    },
    profileMenu: {
      demoCitizen: 'மாதிரி குடிமக்கள் சுயவிவரம்',
      accountId: 'மாதிரி ஐடி',
      languagePreference: 'மொழி விருப்பம்',
      viewProfile: 'சுயவிவரம் & அமைப்புகள்',
      resetDemo: 'மாதிரி தரவை மீட்டமை / வெளியேறு',
      resetConfirmTitle: 'அனைத்து மாதிரி தரவையும் மீட்டமைக்கவா?',
      resetConfirmBody:
        'இது ஆரம்ப கற்பனை மாதிரி விண்ணப்பங்களை மீட்டெடுக்கும், வரைவுகள் மற்றும் உரையாடல் வரலாற்றை அழிக்கும்.',
      resetConfirmAction: 'தரவை மீட்டமை',
      cancel: 'ரத்து செய்',
      resetSuccess: 'மாதிரி பணியிடம் ஆரம்ப கற்பனை பதிவுகளுக்கு மீட்டமைக்கப்பட்டது.',
    },
    landing: {
      heroKicker: 'பொது சேவை வழிகாட்டி மாதிரி · English, தமிழ், हिन्दी',
      heroHeadline: 'அரசு சேவைகள், இன்னும் எளிமையாக.',
      heroSubcopy:
        'பொது சேவை படிகளை எளிய மொழியில் புரிந்து கொள்ளுங்கள், கற்பனை மாதிரி தகுதி விதிகளைச் சரிபாருங்கள், முழுமையான விண்ணப்ப விவரங்களைத் தயாரியுங்கள் மற்றும் அதிகாரி மதிப்பாய்வு முகப்பை அனுபவித்துப் பாருங்கள்.',
      getStarted: 'தொடங்கவும்',
      tryAssistant: 'AI உதவியாளரிடம் கேளுங்கள்',
      exploreOfficer: 'அதிகாரி மாதிரியைப் பார்க்கவும்',
      navServices: 'சேவைகள்',
      navHowItWorks: 'செயல்படும் விதம்',
      navTrust: 'நம்பிக்கை & பாதுகாப்பு',
      navFaq: 'கேள்விகள்',
      servicesHeading: 'வழிகாட்டப்பட்ட பொது சேவை பிரிவுகள்',
      servicesSub:
        'எங்கள் முழுமையான வருமானச் சான்றிதழ் பயிற்சிப் படிவத்துடன் தொடங்குங்கள் அல்லது பிற பொது சேவைகளின் மாதிரி வழிகாட்டிகளைப் பாருங்கள்.',
      startDemoWizard: 'மாதிரி விண்ணப்பத்தைத் தொடங்கு',
      askAboutService: 'உதவியாளரிடம் கேள்',
      sampleGuideOnly: 'மாதிரி அறிமுக வழிகாட்டி',
      howHeading: 'SevaiFlow AI தயாரிப்பை எளிதாக்கும் விதம்',
      howSub:
        'அதிகாரப்பூர்வ அலுவலகத்திற்குச் செல்வதற்கு முன் ஆவணக் குறைபாடுகள் மற்றும் குழப்பத்தைக் குறைக்கும் வெளிப்படையான நான்கு-படி செயல்முறை.',
      howSteps: [
        {
          number: '01.',
          title: 'உங்கள் விருப்ப மொழியில் கேளுங்கள்',
          body: 'தமிழ், ஆங்கிலம் மற்றும் இந்தி மொழிகளுக்கு இடையே எளிதாக மாறுங்கள். மாதிரி படிகள் மற்றும் ஆவண வகைகளை AI உதவியாளரிடம் கேளுங்கள்.',
        },
        {
          number: '02.',
          title: 'விவரங்களைப் படிப்படியாகத் தயாரியுங்கள்',
          body: 'தெளிவான சரிபார்ப்பு மற்றும் எளிய வழிமுறைகளுடன் மாதிரி வருமானச் சான்றிதழ் படிவத்தைக் கற்பனைத் தரவுகளுடன் நிரப்புங்கள்.',
        },
        {
          number: '03.',
          title: 'முழுமையையும் தகுதியையும் தனித்தனியாகப் பாருங்கள்',
          body: 'விடுபட்ட தகவல்கள் மற்றும் ஆவண வகைகளை, கற்பனை மாதிரி தகுதி விதிகளிலிருந்து பிரித்துத் தெளிவாகக் காட்டுகிறது.',
        },
        {
          number: '04.',
          title: 'கண்காணிப்பு மற்றும் அதிகாரி மதிப்பாய்வு',
          body: 'உங்கள் உலாவியில் சேமிக்கப்படும் தனித்துவமான மாதிரி குறிப்பு எண்ணைப் பெற்று, அதிகாரி முகப்பில் நிலை மாற்றத்தைச் சோதிக்கவும்.',
        },
      ],
      trustHeading: 'வெளிப்படைத்தன்மை மற்றும் குடிமக்கள் பாதுகாப்பிற்காக உருவாக்கப்பட்டது',
      trustSub:
        'கல்வி உருவகப்படுத்துதலுக்கும் உண்மையான அரசு செயல்முறைக்கும் இடையிலான தெளிவான எல்லைகள் தவறான தகவல்களிலிருந்து பாதுகாக்கின்றன.',
      trustPoints: [
        {
          title: 'கட்டுப்படுத்தப்பட்ட AI வழிகாட்டுதல்',
          body: 'AI உதவியாளர் இந்தத் தளத்தில் உள்ள மாதிரி வழிகாட்டிகளை மட்டுமே பயன்படுத்துகிறது; தெரியாத தகவல்களை வெளிப்படையாகத் தெரிவிக்கும்.',
        },
        {
          title: 'நிர்ணயிக்கப்பட்ட மாதிரி விதி சரிபார்ப்பு',
          body: 'முழுமை மற்றும் மாதிரி வருமான வரம்பு சரிபார்ப்புகள் வெளிப்படையான விதிகளால் கணக்கிடப்படுகின்றன — அதிகாரப்பூர்வ தீர்ப்பு அல்ல.',
        },
        {
          title: 'உண்மையான தனிப்பட்ட ஆவணங்கள் இல்லை',
          body: 'ஆதார் எண், வங்கி விவரங்கள் அல்லது உண்மையான அடையாள ஆவணங்களை ஒருபோதும் கேட்பதில்லை. ஆவணப் பதிவேற்றங்கள் உருவகப்படுத்தப்பட்டவை.',
        },
        {
          title: 'உலாவி-உள்ளூர் மாதிரி சேமிப்பு',
          body: 'அனைத்து மாதிரி விண்ணப்பங்களும் உங்கள் உலாவியின் localStorage-இல் சேமிக்கப்படும்; எப்போது வேண்டுமானாலும் மீட்டமைக்கலாம்.',
        },
      ],
      faqHeading: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
      faqSub: 'இந்த மாதிரி தளம் எவ்வாறு செயல்படுகிறது என்பது பற்றிய தெளிவான பதில்கள்.',
      faqs: [
        {
          q: 'SevaiFlow AI அதிகாரப்பூர்வ அரசு இணையதளமா?',
          a: 'இல்லை. இது கல்வி நோக்கத்திற்காக உருவாக்கப்பட்ட சுயாதீன மாதிரி தளம். எந்த உண்மையான விண்ணப்பமும் சமர்ப்பிக்கப்படவோ அங்கீகரிக்கப்படவோ இல்லை.',
        },
        {
          q: 'எனது உண்மையான ஆதார் எண் அல்லது வங்கி விவரங்களை உள்ளிடலாமா?',
          a: 'வேண்டாம். கற்பனை மாதிரி விவரங்களை மட்டுமே பயன்படுத்துங்கள். ஆவணப் பட்டியல் உண்மையான கோப்புகளைச் சேமிப்பதில்லை.',
        },
        {
          q: 'தமிழ், ஆங்கிலம், இந்தி மொழிகளை மாற்றினால் நான் உள்ளிட்ட தகவல்கள் அழியுமா?',
          a: 'இல்லை. மொழியை மாற்றும்போது நீங்கள் உள்ளிட்ட படிவத் தகவல்கள், விண்ணப்பங்கள் மற்றும் உரையாடல்கள் அப்படியே பாதுகாக்கப்படும்.',
        },
        {
          q: 'முழுமை சதவீதமும் தகுதியும் எவ்வாறு கணக்கிடப்படுகின்றன?',
          a: 'நீங்கள் உள்ளிட்ட மாதிரி விவரங்கள் மற்றும் ஆவண வகைகளை அடிப்படையாகக் கொண்டு தெளிவான கற்பனை மாதிரி விதிகளால் கணக்கிடப்படுகின்றன.',
        },
      ],
      footerBuiltFor: 'சுயாதீன கல்வி பொது-சேவை மாதிரி தளம் (சிக்கல் அறிக்கை B2).',
      footerLinks: 'விரைவு இணைப்புகள்',
      footerDisclaimerHeading: 'மாதிரி பொறுப்புத்துறப்பு',
    },
    dashboard: {
      welcomePrefix: 'நல்வரவு',
      welcomeSub:
        'உங்கள் மாதிரி விண்ணப்பங்களை மதிப்பாய்வு செய்யுங்கள், ஆவணங்களைத் தயாரியுங்கள் அல்லது AI உதவியாளரிடம் எளிய தமிழில் வழிகாட்டுதல் பெறுங்கள்.',
      startNewApplication: 'சேவைக்கு விண்ணப்பிக்கவும்',
      askAiAssistant: 'AI உதவியாளரிடம் கேள்',
      statTotal: 'மாதிரி விண்ணப்பங்கள்',
      statInProgress: 'சமர்ப்பிக்கப்பட்டவை & பரிசீலனையில்',
      statActionNeeded: 'கூடுதல் தகவல் தேவை',
      statAvgCompleteness: 'சராசரி முழுமை',
      recentTitle: 'சமீபத்திய மாதிரி விண்ணப்பங்கள்',
      viewAll: 'அனைத்தையும் காண்க',
      emptyRecent: 'மாதிரி விண்ணப்பங்கள் எதுவும் இல்லை. புதிய பயிற்சி விண்ணப்பத்தைத் தொடங்குங்கள்.',
      quickActionsTitle: 'விரைவு செயல்கள்',
      quickApplyTitle: 'வருமானச் சான்றிதழ் படிவம்',
      quickApplyDesc: 'நேரடி முழுமை சரிபார்ப்புடன் 4-படி மாதிரி படிவம்.',
      quickAssistantTitle: 'AI குடிமக்கள் உதவியாளர்',
      quickAssistantDesc: 'தமிழ், ஆங்கிலம், இந்தியில் எளிய வழிகாட்டுதல்.',
      quickDocsTitle: 'ஆவணப் பட்டியல்',
      quickDocsDesc: 'தேவையான மாதிரி ஆவண வகைகளைப் பரிசோதிக்கவும்.',
      quickOfficerTitle: 'அதிகாரி முகப்பு (மாதிரி)',
      quickOfficerDesc: 'மாதிரி வரிசையைப் பார்த்து நிலையை மாற்றவும்.',
      notificationsTitle: 'சமீபத்திய அறிவிப்புகள் (மாதிரி)',
      markAllRead: 'அனைத்தும் படித்ததாகக் குறி',
      noNotifications: 'புதிய மாதிரி அறிவிப்புகள் எதுவும் இல்லை.',
      notifInfoNeeded: 'கூடுதல் மாதிரி தகவல் கோரப்பட்டுள்ளது:',
      notifStatusUpdated: 'மாதிரி நிலை புதுப்பிக்கப்பட்டது:',
      notifSubmitted: 'மாதிரி விண்ணப்பம் பதிவு செய்யப்பட்டது:',
      notifWelcome: 'SevaiFlow AI-க்கு நல்வரவு. கற்பனை மாதிரி பதிவுகள் தயாராக உள்ளன.',
      guidanceTitle: 'தயாரிப்பு வழிகாட்டுதல்கள்',
      guidanceItems: [
        {
          title: 'சமர்ப்பிப்பதற்கு முன் முழுமையைச் சரிபார்க்கவும்',
          desc: 'விடுபட்ட புலங்கள் மற்றும் மாதிரி ஆவண வகைகளைக் கண்டறிய படிவத்தில் உள்ள நேரடி சரிபார்ப்பைப் பயன்படுத்தவும்.',
        },
        {
          title: 'கற்பனை விவரங்களை மட்டுமே பயன்படுத்தவும்',
          desc: 'உண்மையான ஆதார் எண், வங்கி விவரங்கள் அல்லது அடையாள ஆவணங்களை உள்ளிட வேண்டாம்.',
        },
        {
          title: 'அதிகாரப்பூர்வ தளத்தில் உறுதிப்படுத்தவும்',
          desc: 'உண்மையான விண்ணப்பத்திற்கு முன் அரசு அதிகாரப்பூர்வ இணையதளத்தில் விதிகளைச் சரிபார்க்கவும்.',
        },
      ],
      helpfulLinksTitle: 'பயனுள்ள மாதிரி இணைப்புகள்',
      helpfulLinkDisclaimer: 'SevaiFlow AI உள்ளக மாதிரி வழிகாட்டி இணைப்புகள்',
    },
    assistant: {
      title: 'AI குடிமக்கள் உதவியாளர்',
      subtitle:
        'மாதிரி சேவை படிகள், கற்பனை தகுதி விதிகள் மற்றும் ஆவணத் தயாரிப்பு குறித்து தமிழ், ஆங்கிலம் அல்லது இந்தியில் கேளுங்கள்.',
      groundingNotice:
        'SevaiFlow AI மாதிரி வழிகாட்டிகளின் அடிப்படையில் மட்டுமே பதிலளிக்கிறது. தெரியாத விவரங்களை வெளிப்படையாக ஒப்புக்கொள்ளும்; அதிகாரப்பூர்வ விதிகளை உருவாக்காது.',
      clearChat: 'உரையாடலை அழி',
      welcomeMessage:
        'வணக்கம்! நான் SevaiFlow AI குடிமக்கள் உதவியாளர். மாதிரி வருமானச் சான்றிதழ் படிகள், கற்பனை மாதிரி விதிகள் மற்றும் ஆவண வகைகளை எளிய தமிழில் விளக்க உதவுவேன். இது ஒரு கல்வி மாதிரி தளம் — உண்மையான ஆதார் அல்லது வங்கி விவரங்களைப் பகிர வேண்டாம். உங்களுக்கு இன்று எவ்வாறு உதவலாம்?',
      suggestedHeading: 'பரிந்துரைக்கப்பட்ட கேள்விகள்',
      suggestedPrompts: [
        'மாதிரி வருமானச் சான்றிதழ் விண்ணப்பத்தைத் தயாரிக்க என்ன படிகள் உள்ளன?',
        'இந்த மாதிரியில் உள்ள கற்பனை வருமான வரம்புகள் என்ன?',
        '100% முழுமைக்கு எந்த மாதிரி ஆவண வகைகள் தேவை?',
        'அதிகாரி முகப்பில் மாதிரி விண்ணப்ப நிலையை எவ்வாறு புதுப்பிப்பது?',
      ],
      inputPlaceholder: 'மாதிரி படிகள், ஆவண வகைகள் அல்லது கண்காணிப்பு பற்றி கேளுங்கள்...',
      send: 'அனுப்பு',
      sending: 'சிந்திக்கிறது...',
      youLabel: 'நீங்கள்',
      assistantLabel: 'SevaiFlow உதவியாளர்',
      retry: 'மீண்டும் முயற்சி',
      errorGeneric: 'உதவியாளர் சேவையைத் தொடர்பு கொள்ள முடியவில்லை. மீண்டும் முயற்சிக்கவும்.',
    },
    wizard: {
      title: 'சேவைக்கு விண்ணப்பிக்கவும் — வருமானச் சான்றிதழ் (மாதிரி)',
      subtitle:
        'நேரடி முழுமை மற்றும் மாதிரி விதி சரிபார்ப்பைப் பார்க்க, கற்பனை விண்ணப்பதாரர் விவரங்களுடன் இந்த 4-படி பயிற்சிப் படிவத்தை நிரப்பவும்.',
      privacyBannerTitle: 'கல்வி உருவகப்படுத்துதல் அறிவிப்பு',
      privacyBannerBody:
        'ஆதார் எண்கள், வங்கி விவரங்கள் அல்லது உண்மையான அடையாள ஆவணங்களை உள்ளிட வேண்டாம். கற்பனை மாதிரி தகவல்களை மட்டுமே பயன்படுத்தவும்.',
      loadSampleBtn: 'கற்பனை மாதிரியை நிரப்பு',
      clearFormBtn: 'படிவத்தை அழி',
      editingDraftNotice: 'சேமிக்கப்பட்ட மாதிரி விண்ணப்பத்தைத் தொடர்கிறது:',
      steps: [
        'விண்ணப்பதாரர் விவரம்',
        'குடும்பம் & வருமானம்',
        'மாதிரி ஆவணங்கள்',
        'மதிப்பாய்வு & உறுதி',
      ],
      step1Title: '01. கற்பனை விண்ணப்பதாரர் & முகவரி விவரங்கள்',
      step1Desc: 'உருவகப்படுத்துதலுக்காக கற்பனை தொடர்பு மற்றும் உள்ளூர் வசிப்பு காலத்தை உள்ளிடவும்.',
      step2Title: '02. மாதிரி குடும்பம் & வருமானத் தகவல்கள்',
      step2Desc: 'குடும்ப உறுப்பினர் எண்ணிக்கை, தொழில் வகை மற்றும் அறிவிக்கப்பட்ட ஆண்டு வருமானத்தை உள்ளிடவும்.',
      step3Title: '03. மாதிரி துணை ஆவண வகைகள்',
      step3Desc:
        'விடுபட்ட ஆவணங்கள் முழுமையை எவ்வாறு பாதிக்கின்றன என்பதைச் சோதிக்க கீழே உள்ள மாதிரி நிலைகளை மாற்றவும்.',
      step4Title: '04. இறுதி மதிப்பாய்வு & சரிபார்ப்பு',
      step4Desc:
        'மாதிரி குறிப்பு எண்ணை உருவாக்கும் முன் உங்கள் கற்பனை விவரங்களையும் மாதிரி விதி சரிபார்ப்பையும் உறுதிப்படுத்தவும்.',
      fields: {
        applicantName: 'கற்பனை விண்ணப்பதாரர் முழுப் பெயர்',
        applicantNamePlaceholder: 'எ.கா., அனன்யா ராமநாதன் (மாதிரி)',
        district: 'மாதிரி மாவட்டம் / மண்டலம்',
        districtPlaceholder: 'எ.கா., சென்னை மாதிரி மண்டலம்',
        wardOrBlock: 'மாதிரி வார்டு அல்லது பகுதி (விருப்பம்)',
        wardOrBlockPlaceholder: 'எ.கா., வார்டு 14 — மாதிரி வடக்கு பகுதி',
        contactPlaceholder: 'மாதிரி மின்னஞ்சல் அல்லது தொடர்பு இடம் (விருப்பம்)',
        contactPlaceholderHint: 'citizen.demo@example.test போன்ற கற்பனை முகவரியைப் பயன்படுத்தவும்',
        yearsAtAddress: 'தற்போதைய மாதிரி முகவரியில் வசிக்கும் ஆண்டுகள்',
        yearsAtAddressHint: 'கற்பனை மாதிரி வசிப்பிட விதி 1 அல்லது அதற்கு மேற்பட்ட ஆண்டுகளைச் சரிபார்க்கிறது.',
        householdSize: 'குடும்ப உறுப்பினர்களின் எண்ணிக்கை',
        occupation: 'முதன்மை தொழில் வகை',
        selectOption: 'ஒரு வகையைத் தேர்ந்தெடுக்கவும்',
        annualIncome: 'அறிவிக்கப்பட்ட ஆண்டு குடும்ப வருமானம் (₹ INR)',
        annualIncomeHint: 'கற்பனை மாதிரி வரம்புகளுக்கு மட்டும் (₹3,00,000 முன்னுரிமை / ₹8,00,000 பொது).',
        purpose: 'மாதிரி சான்றிதழின் நோக்கம்',
      },
      validation: {
        applicantNameRequired: 'கற்பனை விண்ணப்பதாரர் பெயரை உள்ளிடவும்.',
        districtRequired: 'மாதிரி மாவட்டம் அல்லது மண்டலத்தை உள்ளிடவும்.',
        yearsInvalid: 'சரியான ஆண்டு எண்ணிக்கையை உள்ளிடவும் (0 அல்லது அதிகம்).',
        householdInvalid: 'குடும்ப உறுப்பினர் எண்ணிக்கை குறைந்தது 1 ஆக இருக்க வேண்டும்.',
        occupationRequired: 'தொழில் வகையைத் தேர்ந்தெடுக்கவும்.',
        incomeInvalid: 'சரியான ஆண்டு வருமானத் தொகையை உள்ளிடவும்.',
        purposeRequired: 'சான்றிதழின் நோக்கத்தைத் தேர்ந்தெடுக்கவும்.',
        fixErrorsBanner: 'தொடர்வதற்கு முன் சுட்டிக்காட்டப்பட்ட புலங்களைச் சரிசெய்யவும்.',
      },
      back: 'பின்செல்',
      next: 'தொடர்',
      saveDraft: 'வரைவாகச் சேமி',
      submitDemo: 'மாதிரி விண்ணப்பத்தைச் சமர்ப்பி',
      draftSavedToast: 'மாதிரி வரைவு உங்கள் உலாவியில் சேமிக்கப்பட்டது.',
      confirmTitle: 'மாதிரி விண்ணப்பம் பதிவு செய்யப்பட்டது',
      confirmSubtitle:
        'உங்கள் உருவகப்படுத்தப்பட்ட விண்ணப்பம் உலாவியில் சேமிக்கப்பட்டது. உண்மையான அரசு சமர்ப்பிப்பு நடைபெறவில்லை.',
      referenceLabel: 'மாதிரி குறிப்பு எண்',
      viewInTracker: 'எனது விண்ணப்பங்களில் பார்',
      startAnother: 'மற்றொரு மாதிரி படிவத்தைத் தயார் செய்',
      liveCheckerTitle: 'நேரடி முழுமை & மாதிரி விதி சரிபார்ப்பு',
    },
    checker: {
      sectionTitle: 'நிர்ணயிக்கப்பட்ட தகுதி & முழுமை சரிபார்ப்பு',
      simulatedDisclaimer:
        'கற்பனை மாதிரி விதிகளுக்கான சரிபார்ப்பு மட்டுமே — இது அதிகாரப்பூர்வ அரசு முடிவு அல்ல.',
      completenessHeading: 'தகவல் முழுமை',
      completenessNote: 'தேவையான அனைத்து படிவப் புலங்களும் மாதிரி ஆவண வகைகளும் நிரப்பப்பட்டுள்ளதா என்பதைச் சரிபார்க்கிறது.',
      missingInfoHeading: 'விடுபட்ட தகவல்கள்',
      allInfoComplete: 'தேவையான அனைத்து மாதிரி புலங்களும் ஆவண வகைகளும் முழுமையாக உள்ளன.',
      sampleRulesHeading: 'கற்பனை மாதிரி விதி மதிப்பீடு',
      sampleRulesSub: 'விடுபட்ட தகவல்களிலிருந்து தனியாக நிலையான மாதிரி விதிகளால் மதிப்பிடப்படுகிறது.',
      ruleResidency: 'மாதிரி வசிப்பிட விதி (≥ 1 ஆண்டு)',
      ruleResidencyPass: 'கற்பனை ≥ 1 ஆண்டு மாதிரி வழிகாட்டுதலுக்குப் பொருந்துகிறது',
      ruleResidencyFail: 'கற்பனை 1 ஆண்டு மாதிரி வரம்பிற்குக் கீழ் உள்ளது',
      ruleResidencyPending: 'வசிக்கும் ஆண்டுகள் எதிர்பார்க்கப்படுகிறது',
      ruleIncome: 'மாதிரி வருமானப் பிரிவு விதி',
      ruleHousehold: 'மாதிரி குடும்ப உறுப்பினர் விதி (≥ 1 நபர்)',
      ruleHouseholdPass: 'சரியான குடும்ப உறுப்பினர் எண்ணிக்கை உள்ளிடப்பட்டது',
      ruleHouseholdFail: 'குடும்ப எண்ணிக்கை குறைந்தது 1 இருக்க வேண்டும்',
      ruleHouseholdPending: 'குடும்ப எண்ணிக்கை எதிர்பார்க்கப்படுகிறது',
      verdicts: {
        incomplete_info: {
          label: 'முழுமையற்ற தகவல்',
          detail:
            'மாதிரி தகுதி விதிகளை முழுமையாக மதிப்பிடுவதற்கு முன் விடுபட்ட புலங்களையும் மாதிரி ஆவண வகைகளையும் நிரப்பவும்.',
        },
        meets_sample_rules: {
          label: 'கற்பனை மாதிரி விதிகளுக்குப் பொருந்துகிறது',
          detail:
            'உங்கள் கற்பனை விவரங்கள் மாதிரி வழிகாட்டுதலுக்குப் பொருந்துகின்றன. அதிகாரப்பூர்வ விதிகளை அரசு தளத்தில் உறுதிப்படுத்தவும்.',
        },
        review_needed_sample: {
          label: 'கற்பனை மாதிரி வரம்பிற்கு வெளியே — மதிப்பாய்வு தேவை',
          detail:
            'அனைத்து விவரங்களும் முழுமையாக உள்ளன; ஆனால் ஒன்று அல்லது அதற்கு மேற்பட்ட தகவல்கள் கற்பனை மாதிரி வரம்பிற்கு வெளியே உள்ளன.',
        },
      },
      incomeBrackets: {
        not_evaluated: 'மாதிரி பிரிவைப் பார்க்க ஆண்டு வருமானத்தை உள்ளிடவும்',
        priority_sample: 'மாதிரி முன்னுரிமைப் பிரிவிற்குள் (≤ ₹3,00,000)',
        standard_sample: 'மாதிரி பொதுப் பிரிவிற்குள் (₹3,00,001 – ₹8,00,000)',
        above_sample_ceiling: 'கற்பனை மாதிரி உச்சவரம்பிற்கு மேல் (> ₹8,00,000)',
      },
      fieldLabels: {
        applicantName: 'விண்ணப்பதாரர் முழுப் பெயர்',
        district: 'மாதிரி மாவட்டம் / மண்டலம்',
        yearsAtAddress: 'தற்போதைய முகவரியில் ஆண்டுகள்',
        householdSize: 'குடும்ப உறுப்பினர் எண்ணிக்கை',
        occupation: 'தொழில் வகை',
        annualIncome: 'அறிவிக்கப்பட்ட ஆண்டு வருமானம்',
        purpose: 'சான்றிதழின் நோக்கம்',
      },
    },
    documents: {
      title: 'ஆவணப் பட்டியல் (உருவகப்படுத்தப்பட்டது)',
      subtitle:
        'மாதிரி வருமானச் சான்றிதழுக்குத் தேவையான ஆவண வகைகளைப் பார்த்து மாதிரி பதிவேற்ற நிலையைச் சோதிக்கவும்.',
      safetyNotice:
        'உருவகப்படுத்தப்பட்ட பதிவேற்றம் மட்டுமே. உண்மையான ஆதார், வங்கி அறிக்கை அல்லது அடையாளக் கோப்புகளைப் பதிவேற்ற வேண்டாம்.',
      linkedAppLabel: 'சரிபார்ப்புப் பட்டியல் இணைக்கப்பட்டது:',
      standaloneMode: 'தற்போதைய விண்ணப்ப வரைவு',
      requiredLabel: '100% முழுமைக்கு அவசியம்',
      optionalLabel: 'விருப்ப மாதிரி இடம்',
      uploadedState: 'பதிவேற்றப்பட்டது (மாதிரி)',
      notUploadedState: 'பதிவேற்றப்படவில்லை',
      simulateUpload: 'மாதிரி பதிவேற்றம்',
      replaceSimulated: 'மாதிரி கோப்பை மாற்று',
      removeSimulated: 'அகற்று',
      fileLabel: 'மாதிரி இணைப்பு',
      summaryReady: 'தேவையான மாதிரி ஆவண வகைகள் தயாராக உள்ளன',
      ofRequired: '/',
    },
    tracker: {
      title: 'எனது விண்ணப்பங்கள் (மாதிரி கண்காணிப்பு)',
      subtitle:
        'மாதிரி குறிப்பு எண்கள், முழுமை சதவீதம் மற்றும் அதிகாரி மாதிரி குறிப்புகளை இங்கே கண்காணிக்கவும்.',
      searchPlaceholder: 'குறிப்பு எண், பெயர் அல்லது மண்டலத்தால் தேடுங்கள்...',
      allStatuses: 'அனைத்து நிலைகளும்',
      emptyTitle: 'பொருந்தும் மாதிரி விண்ணப்பங்கள் இல்லை',
      emptyBody: 'தேடல் வடிகட்டியை மாற்றவும் அல்லது புதிய மாதிரி விண்ணப்பத்தைத் தொடங்கவும்.',
      startFirst: 'மாதிரி விண்ணப்பத்தைத் தொடங்கு',
      refColumn: 'குறிப்பு எண்',
      applicantColumn: 'விண்ணப்பதாரர் & மண்டலம்',
      statusColumn: 'மாதிரி நிலை',
      completenessColumn: 'முழுமை',
      updatedColumn: 'புதுப்பிக்கப்பட்டது',
      actionsColumn: 'செயல்கள்',
      inspectBtn: 'விவரங்களைப் பார்',
      resumeDraftBtn: 'வரைவைத் தொடர்',
      simulatedTag: 'உருவகப்படுத்தப்பட்ட மாதிரி பதிவு',
      detailTitle: 'மாதிரி விண்ணப்பப் பதிவு',
      timelineHeading: 'மாதிரி செயல்முறை நிலை',
      officerRemarksHeading: 'அதிகாரி மாதிரி குறிப்புகள்',
      noRemarks: 'மாதிரி அதிகாரி குறிப்புகள் இன்னும் பதிவு செய்யப்படவில்லை.',
      householdSummary: 'கற்பனை விண்ணப்பதாரர் & குடும்ப விவரங்கள்',
      documentsSummary: 'மாதிரி ஆவண வகைகள்',
    },
    officer: {
      title: 'அதிகாரி முகப்பு (மாதிரி பங்கு)',
      subtitle:
        'பொது சேவை அலுவலகம் மாதிரி விண்ணப்பங்களை எவ்வாறு ஆய்வு செய்கிறது, விடுபட்ட தகவல்களைப் பார்க்கிறது மற்றும் நிலையை மாற்றுகிறது என்பதைச் சோதிக்கவும்.',
      simulatedBanner:
        'உருவகப்படுத்தப்பட்ட அதிகாரி பார்வை — இங்குள்ள அனைத்து பதிவுகளும் நிலை மாற்றங்களும் உங்கள் உலாவியில் சேமிக்கப்படும் மாதிரி தரவுகள் மட்டுமே.',
      searchPlaceholder: 'குறிப்பு எண், பெயர் அல்லது மண்டலத்தால் வடிகட்டு...',
      filterAll: 'அனைத்து பதிவுகளும்',
      filterIncomplete: 'விடுபட்ட தகவல் (<100%)',
      filterComplete: 'முழுமையானவை (100%)',
      queueHeading: 'மாதிரி விண்ணப்ப வரிசை',
      emptyQueue: 'தற்போதைய வடிகட்டிக்குப் பொருந்தும் பதிவுகள் இல்லை.',
      selectPrompt: 'விவரங்களைப் பார்த்து நிலையை மாற்ற வரிசையிலிருந்து ஒரு மாதிரி விண்ணப்பத்தைத் தேர்ந்தெடுக்கவும்.',
      detailHeading: 'மாதிரி விண்ணப்ப ஆய்வு',
      updateStatusHeading: 'மாதிரி விண்ணப்ப நிலையைப் புதுப்பி',
      statusLabel: 'மாதிரி நிலை',
      remarksLabel: 'மாதிரி அதிகாரி குறிப்புகள்',
      remarksPlaceholder: 'விடுபட்ட ஆவணங்கள் அல்லது அடுத்த மாதிரி படி குறித்த தெளிவான குறிப்பை எழுதவும்...',
      saveDecisionBtn: 'மாதிரி நிலையைச் சேமி',
      updatedSuccess: 'மாதிரி நிலை மற்றும் குறிப்புகள் உலாவியில் புதுப்பிக்கப்பட்டன.',
      missingItemsLabel: 'கண்டறியப்பட்ட விடுபட்ட தகவல்கள்',
      noMissingItems: 'விடுபட்ட தேவையான புலங்கள் அல்லது ஆவண வகைகள் எதுவும் இல்லை.',
    },
    analytics: {
      title: 'மாதிரி பகுப்பாய்வு',
      subtitle:
        'உங்கள் உலாவியில் சேமிக்கப்பட்டுள்ள மாதிரி விண்ணப்பப் பதிவுகளிலிருந்து நேரடியாகக் கணக்கிடப்படும் புள்ளிவிவரங்கள்.',
      simulatedNote: 'அனைத்து எண்களும் உள்ளூர் மாதிரி பதிவுகளை மட்டுமே காட்டுகின்றன — உண்மையான அரசு புள்ளிவிவரங்கள் அல்ல.',
      totalRecords: 'மொத்த மாதிரி பதிவுகள்',
      avgCompleteness: 'சராசரி முழுமை',
      readyForReview: '100% முழுமையானவை',
      needsMoreInfo: 'கூடுதல் தகவல் தேவை',
      statusBreakdownTitle: 'மாதிரி நிலை வாரியான விண்ணப்பங்கள்',
      completenessDistributionTitle: 'முழுமை தயார்நிலை பகிர்வு',
      sampleEligibilityBreakdownTitle: 'மாதிரி விதி மதிப்பீட்டு பகிர்வு',
      bucketComplete: 'முழுமை (100%)',
      bucketPartial: 'பகுதி (60–99%)',
      bucketEarly: 'ஆரம்ப வரைவு (<60%)',
      recordsUnit: 'பதிவுகள்',
      emptyAnalytics: 'மாதிரி பதிவுகள் எதுவும் இல்லை. பகுப்பாய்வைப் பார்க்க மாதிரி தரவை மீட்டமைக்கவும் அல்லது விண்ணப்பம் சேர்க்கவும்.',
      liveCalculationNote: 'விண்ணப்பங்களைச் சமர்ப்பிக்கும்போதோ அல்லது அதிகாரி முகப்பில் நிலையை மாற்றும்போதோ புள்ளிவிவரங்கள் தானாகப் புதுப்பிக்கப்படும்.',
    },
    support: {
      title: 'உதவி & ஆதரவு',
      subtitle:
        'மாதிரி தளப் பயன்பாட்டு வழிகாட்டுதல்கள், மாதிரி உதவி எண் இடம் மற்றும் பாதுகாப்பு குறிப்புகளைப் பாருங்கள்.',
      helplineCardTitle: 'மாதிரி உதவி எண் இடம்',
      helplineCardDesc:
        'கீழே காட்டப்படுவது கல்வி மாதிரிக்கான எண் மட்டுமே. உண்மையான பயன்பாட்டிற்கு முன் அதிகாரப்பூர்வ எண்ணுடன் மாற்றவும்.',
      officeHoursTitle: 'மாதிரி சேவை நேரம் (இடம்)',
      officeHoursValue: 'திங்கள் – வெள்ளி, 09:30 – 17:30 (மாதிரி இடம்)',
      guideTopicsTitle: 'பொது வழிகாட்டி தலைப்புகள்',
      guideTopics: [
        {
          title: 'அதிகாரப்பூர்வ அலுவலகத்திற்குச் செல்லும் முன் தயாரிப்பது எப்படி',
          body: 'தேவையான ஆவண வகைகளைப் புரிந்துகொள்ள வருமானச் சான்றிதழ் படிவம் மற்றும் ஆவணப் பட்டியலைப் பயன்படுத்தி, பின்னர் அதிகாரப்பூர்வ இணையதளத்தில் உறுதிப்படுத்தவும்.',
        },
        {
          title: 'முழுமையும் தகுதியும் ஏன் தனியாகக் காட்டப்படுகின்றன',
          body: 'ஆவணக் குறைபாடு என்பது தகுதியின்மை அல்ல. இரண்டையும் பிரித்துக் காட்டுவதால் விடுபட்ட தகவல்களை எளிதாகச் சரிசெய்யலாம்.',
        },
        {
          title: 'தரவு இழப்பின்றி மொழி மாற்றம்',
          body: 'மேல் பட்டியில் தமிழ், ஆங்கிலம் அல்லது இந்தியை எப்போது வேண்டுமானாலும் தேர்ந்தெடுக்கலாம். உங்கள் படிவத் தரவு பாதுகாக்கப்படும்.',
        },
      ],
      askAssistantCta: 'AI குடிமக்கள் உதவியாளரைத் திற',
    },
    profile: {
      title: 'மாதிரி சுயவிவரம் & விருப்பங்கள்',
      subtitle: 'உங்கள் மாதிரி குடிமக்கள் விவரம், மொழி விருப்பம் மற்றும் உலாவித் தரவை நிர்வகிக்கவும்.',
      demoIdentityHeading: 'மாதிரி குடிமக்கள் சுயவிவரம்',
      displayNameLabel: 'மாதிரி பெயர்',
      accountIdLabel: 'மாதிரி கணக்கு ஐடி',
      districtLabel: 'இயல்புநிலை மாதிரி மண்டலம்',
      contactLabel: 'மாதிரி தொடர்பு',
      languageSectionTitle: 'மொழி விருப்பம்',
      languageSectionDesc: 'அனைத்து வழிசெலுத்தல், படிவங்கள், சரிபார்ப்புச் செய்திகள் மற்றும் AI உதவியாளர் பதில்களை உடனடியாக மொழிபெயர்க்கும்.',
      dataControlTitle: 'மாதிரி தரவு கட்டுப்பாடுகள்',
      dataControlDesc: 'அனைத்து விண்ணப்பங்களும் உலாவியில் சேமிக்கப்படுகின்றன. ஆரம்ப கற்பனை பதிவுகளை எப்போது வேண்டுமானாலும் மீட்டமைக்கலாம்.',
      resetBtn: 'மாதிரி தரவை மீட்டமை',
      storedAppsCount: 'இந்த உலாவியில் சேமிக்கப்பட்டுள்ள மாதிரி விண்ணப்பங்கள்',
    },
    statuses: {
      Draft: 'வரைவு (Draft)',
      'Submitted (Demo)': 'சமர்ப்பிக்கப்பட்டது (மாதிரி)',
      'Under Review (Demo)': 'பரிசீலனையில் உள்ளது (மாதிரி)',
      'More Information Required (Demo)': 'கூடுதல் தகவல் தேவை (மாதிரி)',
    },
    occupations: {
      salaried: 'ஊதியப் பணியாளர்',
      self_employed: 'சுயதொழில் / சிறு வணிகம்',
      agriculture: 'வேளாண்மை & சார்ந்த பணி',
      daily_wage: 'தினக்கூலி / அமைப்புசாரா துறை',
      student_dependent: 'மாணவர் / சார்ந்த குடும்பம்',
      retired: 'ஓய்வுபெற்ற / ஓய்வூதிய குடும்பம்',
    },
    purposes: {
      education: 'உயர் கல்வி / சேர்க்கை',
      scholarship: 'மாணவர் உதவித்தொகை வழிகாட்டி',
      welfare_preview: 'நலத்திட்ட முன்னேற்பாடு',
      general_record: 'பொது மாதிரி பதிவு',
    },
  },

  hi: {
    brand: {
      name: 'SevaiFlow AI',
      tagline: 'सरकारी सेवाएँ, अब और सरल।',
      prototypeShort: 'शैक्षिक प्रोटोटाइप — सिम्युलेटेड डेमो डेटा',
      helplineButton: 'डेमो हेल्पलाइन नंबर',
      helplineTitle: 'डेमो हेल्पलाइन एवं सहायता प्लेसहोल्डर',
      helplineSubtitle: 'प्रोटोटाइप प्रदर्शन के लिए नमूना नागरिक सहायता संपर्क',
      helplinePlaceholderLabel: 'डेमो हेल्पलाइन नंबर (प्लेसहोल्डर)',
      helplinePlaceholderValue: '0000-000-0000',
      helplineNotEmergency:
        'यह एक शैक्षिक प्रोटोटाइप के लिए प्लेसहोल्डर नंबर है। यह कोई वास्तविक सरकारी हेल्पलाइन या आपातकालीन सेवा नहीं है।',
      helplineReplaceHint:
        'किसी भी सार्वजनिक उपयोग से पहले व्यवस्थापक इस प्लेसहोल्डर को सत्यापित आधिकारिक हेल्पलाइन नंबर से बदल सकते हैं।',
      openHelpSupport: 'सहायता एवं समर्थन खोलें',
      close: 'बंद करें',
    },
    nav: {
      landing: 'होम',
      overview: 'अवलोकन',
      assistant: 'AI नागरिक सहायक',
      apply: 'सेवा के लिए आवेदन करें',
      applications: 'मेरे आवेदन',
      documents: 'दस्तावेज़ चेकलिस्ट',
      support: 'सहायता एवं समर्थन',
      officer: 'अधिकारी डैशबोर्ड (डेमो)',
      analytics: 'विश्लेषण',
      profile: 'प्रोफ़ाइल',
      citizenSection: 'नागरिक कार्यक्षेत्र',
      officeSection: 'कार्यालय एवं विश्लेषण (डेमो)',
      backToHome: 'सार्वजनिक मुख्य पृष्ठ',
      openMenu: 'नेविगेशन मेनू खोलें',
      closeMenu: 'नेविगेशन मेनू बंद करें',
    },
    profileMenu: {
      demoCitizen: 'डेमो नागरिक प्रोफ़ाइल',
      accountId: 'डेमो आईडी',
      languagePreference: 'इंटरफ़ेस भाषा',
      viewProfile: 'प्रोफ़ाइल एवं सेटिंग्स',
      resetDemo: 'डेमो डेटा रीसेट करें / साइन आउट',
      resetConfirmTitle: 'सभी डेमो डेटा रीसेट करें?',
      resetConfirmBody:
        'यह प्रारंभिक काल्पनिक नमूना आवेदनों को पुनर्स्थापित करेगा और इस ब्राउज़र में ड्राफ़्ट व चैट इतिहास साफ़ कर देगा।',
      resetConfirmAction: 'डेमो डेटा रीसेट करें',
      cancel: 'रद्द करें',
      resetSuccess: 'डेमो कार्यक्षेत्र प्रारंभिक काल्पनिक नमूना रिकॉर्ड पर रीसेट हो गया है।',
    },
    landing: {
      heroKicker: 'नागरिक सेवा मार्गदर्शन प्रोटोटाइप · English, தமிழ், हिन्दी',
      heroHeadline: 'सरकारी सेवाएँ, अब और सरल।',
      heroSubcopy:
        'सरल भाषा में सार्वजनिक सेवा चरण समझें, काल्पनिक नमूना पात्रता नियम जांचें, पूर्ण आवेदन विवरण तैयार करें और अधिकारी समीक्षा डैशबोर्ड का अनुभव करें — एक ही बहुभाषी मंच पर।',
      getStarted: 'शुरू करें',
      tryAssistant: 'AI नागरिक सहायक से पूछें',
      exploreOfficer: 'अधिकारी डेमो देखें',
      navServices: 'सेवाएँ',
      navHowItWorks: 'यह कैसे काम करता है',
      navTrust: 'विश्वास एवं सुरक्षा',
      navFaq: 'सामान्य प्रश्न',
      servicesHeading: 'मार्गदर्शित सार्वजनिक सेवा मॉड्यूल',
      servicesSub:
        'हमारे पूर्ण इंटरैक्टिव आय प्रमाण पत्र अभ्यास विज़ार्ड से शुरू करें या अन्य नागरिक सेवाओं के नमूना मार्गदर्शन देखें।',
      startDemoWizard: 'डेमो आवेदन शुरू करें',
      askAboutService: 'सहायक से पूछें',
      sampleGuideOnly: 'नमूना अवलोकन गाइड',
      howHeading: 'SevaiFlow AI तैयारी को कैसे सरल बनाता है',
      howSub:
        'आधिकारिक कार्यालय जाने से पहले अधूरे दस्तावेज़ों और भ्रम को कम करने के लिए डिज़ाइन की गई पारदर्शी चार-चरणीय प्रक्रिया।',
      howSteps: [
        {
          number: '01.',
          title: 'अपनी पसंदीदा भाषा में पूछें',
          body: 'अंग्रेज़ी, तमिल और हिंदी के बीच सहजता से बदलें। नमूना चरणों और आवश्यक दस्तावेज़ श्रेणियों के बारे में AI सहायक से पूछें।',
        },
        {
          number: '02.',
          title: 'चरण-दर-चरण विवरण तैयार करें',
          body: 'स्पष्ट सत्यापन, सरल निर्देशों और काल्पनिक नमूना विवरणों के साथ डेमो आय प्रमाण पत्र फ़ॉर्म पूरा करें।',
        },
        {
          number: '03.',
          title: 'पूर्णता और पात्रता को अलग-अलग देखें',
          body: 'निर्धारित जांच छूटे हुए विवरण और दस्तावेज़ श्रेणियों को काल्पनिक नमूना पात्रता नियमों से अलग दिखाती है।',
        },
        {
          number: '04.',
          title: 'ट्रैक करें और कार्यालय समीक्षा जांचें',
          body: 'अपने ब्राउज़र में सहेजी गई अनूठी डेमो संदर्भ संख्या प्राप्त करें और अधिकारी डैशबोर्ड में स्थिति बदलकर देखें।',
        },
      ],
      trustHeading: 'पारदर्शिता और नागरिक सुरक्षा के लिए निर्मित',
      trustSub:
        'शैक्षिक सिमुलेशन और आधिकारिक सरकारी प्रक्रियाओं के बीच स्पष्ट सीमाएँ नागरिकों को गलत जानकारी से बचाती हैं।',
      trustPoints: [
        {
          title: 'सख्ती से सीमित AI मार्गदर्शन',
          body: 'AI नागरिक सहायक केवल इस ऐप में दिए गए नमूना गाइड का उपयोग करता है और अज्ञात जानकारी होने पर स्पष्ट रूप से बताता है।',
        },
        {
          title: 'निर्धारित नमूना नियम जांच',
          body: 'पूर्णता और नमूना आय/निवास जांच पारदर्शी नियमों से होती है — कोई मनमाना AI अनुमान या आधिकारिक दावा नहीं।',
        },
        {
          title: 'कोई संवेदनशील व्यक्तिगत दस्तावेज़ नहीं',
          body: 'SevaiFlow AI कभी आधार संख्या, बैंक खाता या वास्तविक पहचान पत्र नहीं मांगता। सभी अपलोड सुरक्षित रूप से सिम्युलेटेड हैं।',
        },
        {
          title: 'ब्राउज़र-स्थानीय डेमो संग्रहण',
          body: 'सभी नमूना आवेदन और स्थिति परिवर्तन आपके ब्राउज़र localStorage में रहते हैं और कभी भी रीसेट किए जा सकते हैं।',
        },
      ],
      faqHeading: 'अक्सर पूछे जाने वाले प्रश्न',
      faqSub: 'यह प्रोटोटाइप कैसे काम करता है और इसकी सीमाएँ क्या हैं, इस बारे में स्पष्ट उत्तर।',
      faqs: [
        {
          q: 'क्या SevaiFlow AI एक आधिकारिक सरकारी वेबसाइट है?',
          a: 'नहीं। यह समस्या कथन B2 के लिए बनाया गया एक स्वतंत्र शैक्षिक प्रोटोटाइप है। कोई वास्तविक आवेदन जमा, सत्यापित या स्वीकृत नहीं होता।',
        },
        {
          q: 'क्या मुझे अपना वास्तविक आधार नंबर या बैंक विवरण दर्ज करना चाहिए?',
          a: 'कभी नहीं। कृपया केवल काल्पनिक नमूना विवरण उपयोग करें। दस्तावेज़ चेकलिस्ट वास्तविक फ़ाइलें संग्रहीत नहीं करती।',
        },
        {
          q: 'क्या अंग्रेज़ी, तमिल और हिंदी के बीच बदलने से मेरा फ़ॉर्म डेटा मिट जाएगा?',
          a: 'नहीं। हेडर में भाषा बदलने पर आपके सभी फ़ॉर्म विवरण, डेमो आवेदन और प्राथमिकताएँ सुरक्षित रहती हैं।',
        },
        {
          q: 'पात्रता और पूर्णता प्रतिशत की गणना कैसे की जाती है?',
          a: 'इनकी गणना आपके दर्ज नमूना विवरणों और चेकलिस्ट आइटमों के आधार पर स्पष्ट रूप से लेबल किए गए काल्पनिक नियमों से की जाती है।',
        },
      ],
      footerBuiltFor: 'स्वतंत्र शैक्षिक नागरिक-तकनीक प्रोटोटाइप (समस्या कथन B2)।',
      footerLinks: 'त्वरित नेविगेशन',
      footerDisclaimerHeading: 'प्रोटोटाइप अस्वीकरण',
    },
    dashboard: {
      welcomePrefix: 'पुनः स्वागत है',
      welcomeSub:
        'अपने सिम्युलेटेड आवेदनों की समीक्षा करें, दस्तावेज़ तैयार करें, या बहुभाषी AI नागरिक सहायक से सरल हिंदी में मार्गदर्शन लें।',
      startNewApplication: 'सेवा के लिए आवेदन करें',
      askAiAssistant: 'AI सहायक से पूछें',
      statTotal: 'डेमो आवेदन',
      statInProgress: 'जमा एवं समीक्षाधीन',
      statActionNeeded: 'अतिरिक्त जानकारी आवश्यक',
      statAvgCompleteness: 'औसत पूर्णता',
      recentTitle: 'हाल के डेमो आवेदन',
      viewAll: 'सभी आवेदन देखें',
      emptyRecent: 'अभी कोई डेमो आवेदन सहेजा नहीं गया है। डेमो संदर्भ संख्या बनाने के लिए अभ्यास आवेदन शुरू करें।',
      quickActionsTitle: 'त्वरित क्रियाएँ',
      quickApplyTitle: 'आय प्रमाण पत्र विज़ार्ड',
      quickApplyDesc: 'लाइव पूर्णता जांच के साथ 4-चरणीय डेमो फ़ॉर्म।',
      quickAssistantTitle: 'AI नागरिक सहायक',
      quickAssistantDesc: 'हिंदी, तमिल या अंग्रेज़ी में सरल मार्गदर्शन।',
      quickDocsTitle: 'दस्तावेज़ चेकलिस्ट',
      quickDocsDesc: 'आवश्यक नमूना श्रेणियाँ देखें और अपलोड सिम्युलेट करें।',
      quickOfficerTitle: 'अधिकारी डैशबोर्ड (डेमो)',
      quickOfficerDesc: 'सिम्युलेटेड कतार देखें और डेमो स्थिति बदलें।',
      notificationsTitle: 'हाल के अपडेट (डेमो)',
      markAllRead: 'सभी पठित चिह्नित करें',
      noNotifications: 'आपने सभी सिम्युलेटेड अपडेट देख लिए हैं।',
      notifInfoNeeded: 'अतिरिक्त सिम्युलेटेड जानकारी आवश्यक:',
      notifStatusUpdated: 'डेमो स्थिति अपडेट हुई:',
      notifSubmitted: 'डेमो आवेदन संदर्भ संख्या के साथ दर्ज हुआ:',
      notifWelcome: 'SevaiFlow AI में स्वागत है। काल्पनिक डेमो रिकॉर्ड देखने के लिए तैयार हैं।',
      guidanceTitle: 'तैयारी संबंधी सुझाव',
      guidanceItems: [
        {
          title: 'जमा करने से पहले पूर्णता जांचें',
          desc: 'छूटे हुए फ़ील्ड और नमूना दस्तावेज़ श्रेणियाँ पहले से पहचानने के लिए लाइव जांच का उपयोग करें।',
        },
        {
          title: 'केवल काल्पनिक विवरण दर्ज करें',
          desc: 'इस प्रोटोटाइप में वास्तविक आधार नंबर, बैंक खाते या व्यक्तिगत पहचान दस्तावेज़ दर्ज न करें।',
        },
        {
          title: 'आधिकारिक पोर्टल पर पुष्टि करें',
          desc: 'वास्तविक पात्रता सीमाएँ और शुल्क हमेशा सत्यापित आधिकारिक सरकारी वेबसाइट पर जांचें।',
        },
      ],
      helpfulLinksTitle: 'उपयोगी डेमो लिंक',
      helpfulLinkDisclaimer: 'SevaiFlow AI के भीतर सिम्युलेटेड मार्गदर्शन लिंक',
    },
    assistant: {
      title: 'AI नागरिक सहायक',
      subtitle:
        'नमूना सेवा चरणों, काल्पनिक पात्रता नियमों और दस्तावेज़ तैयारी के बारे में हिंदी, तमिल या अंग्रेज़ी में प्रश्न पूछें।',
      groundingNotice:
        'केवल SevaiFlow AI के नमूना गाइड पर आधारित। जानकारी न होने पर यह स्पष्ट रूप से बताता है और कभी आधिकारिक नियम नहीं गढ़ता।',
      clearChat: 'बातचीत साफ़ करें',
      welcomeMessage:
        'नमस्ते! मैं SevaiFlow AI नागरिक सहायक हूँ। मैं सरल हिंदी में नमूना आय प्रमाण पत्र चरण, काल्पनिक पात्रता नियम और सिम्युलेटेड दस्तावेज़ श्रेणियाँ समझा सकता हूँ। कृपया ध्यान दें कि यह एक शैक्षिक प्रोटोटाइप है — वास्तविक आधार या बैंक विवरण साझा न करें। आज मैं आपकी कैसे सहायता करूँ?',
      suggestedHeading: 'सुझाए गए प्रश्न',
      suggestedPrompts: [
        'डेमो आय प्रमाण पत्र आवेदन तैयार करने के चरण क्या हैं?',
        'इस प्रोटोटाइप में काल्पनिक नमूना आय सीमाएँ क्या हैं?',
        '100% पूर्णता के लिए कौन सी नमूना दस्तावेज़ श्रेणियाँ आवश्यक हैं?',
        'अधिकारी डैशबोर्ड में डेमो आवेदन की स्थिति कैसे बदली जाती है?',
      ],
      inputPlaceholder: 'नमूना चरणों, आवश्यक दस्तावेज़ श्रेणियों या डेमो ट्रैकिंग के बारे में पूछें...',
      send: 'भेजें',
      sending: 'उत्तर तैयार हो रहा है...',
      youLabel: 'आप',
      assistantLabel: 'SevaiFlow सहायक',
      retry: 'पुनः प्रयास करें',
      errorGeneric: 'सहायक सेवा से संपर्क नहीं हो सका। कृपया पुनः प्रयास करें।',
    },
    wizard: {
      title: 'सेवा के लिए आवेदन करें — आय प्रमाण पत्र (डेमो)',
      subtitle:
        'लाइव पूर्णता और नमूना नियम जांच देखने के लिए काल्पनिक आवेदक विवरणों के साथ यह 4-चरणीय अभ्यास फ़ॉर्म भरें।',
      privacyBannerTitle: 'शैक्षिक सिमुलेशन सूचना',
      privacyBannerBody:
        'कृपया आधार नंबर, बैंक विवरण या वास्तविक पहचान पत्र दर्ज न करें। केवल काल्पनिक नमूना जानकारी उपयोग करें।',
      loadSampleBtn: 'काल्पनिक नमूना भरें',
      clearFormBtn: 'फ़ॉर्म साफ़ करें',
      editingDraftNotice: 'सहेजे गए डेमो आवेदन को जारी रखा जा रहा है:',
      steps: [
        'आवेदक विवरण',
        'परिवार एवं आय',
        'नमूना दस्तावेज़',
        'समीक्षा एवं पुष्टि',
      ],
      step1Title: '01. काल्पनिक आवेदक एवं पता विवरण',
      step1Desc: 'सिमुलेशन के लिए काल्पनिक नागरिक संपर्क और स्थानीय निवास अवधि दर्ज करें।',
      step2Title: '02. सिम्युलेटेड परिवार एवं आय जानकारी',
      step2Desc: 'नमूना परिवार का आकार, व्यवसाय श्रेणी और घोषित वार्षिक आय दर्ज करें।',
      step3Title: '03. सिम्युलेटेड सहायक दस्तावेज़ श्रेणियाँ',
      step3Desc:
        'छूटे हुए दस्तावेज़ पूर्णता को कैसे प्रभावित करते हैं यह जांचने के लिए नीचे सिम्युलेटेड स्थिति बदलें। कोई वास्तविक फ़ाइल संग्रहीत नहीं होती।',
      step4Title: '04. अंतिम समीक्षा एवं निर्धारित जांच',
      step4Desc:
        'डेमो संदर्भ संख्या बनाने से पहले अपने काल्पनिक विवरण और पूर्णता बनाम नमूना नियम जांच की समीक्षा करें।',
      fields: {
        applicantName: 'काल्पनिक आवेदक का पूरा नाम',
        applicantNamePlaceholder: 'जैसे, अनन्या रामनाथन (नमूना)',
        district: 'नमूना ज़िला / क्षेत्र',
        districtPlaceholder: 'जैसे, चेन्नई नमूना क्षेत्र',
        wardOrBlock: 'नमूना वार्ड या ब्लॉक (वैकल्पिक)',
        wardOrBlockPlaceholder: 'जैसे, वार्ड 14 — नमूना उत्तर ब्लॉक',
        contactPlaceholder: 'डेमो संपर्क ईमेल या प्लेसहोल्डर (वैकल्पिक)',
        contactPlaceholderHint: 'citizen.demo@example.test जैसा काल्पनिक पता उपयोग करें',
        yearsAtAddress: 'वर्तमान नमूना पते पर निवास के वर्ष',
        yearsAtAddressHint: 'काल्पनिक नमूना निवास नियम 1 या अधिक वर्ष की जांच करता है।',
        householdSize: 'परिवार के सदस्यों की संख्या',
        occupation: 'मुख्य व्यवसाय श्रेणी',
        selectOption: 'एक श्रेणी चुनें',
        annualIncome: 'घोषित वार्षिक पारिवारिक आय (₹ INR)',
        annualIncomeHint: 'केवल काल्पनिक नमूना सीमा जांच के लिए (₹3,00,000 प्राथमिकता / ₹8,00,000 सामान्य)।',
        purpose: 'नमूना प्रमाण पत्र का उद्देश्य',
      },
      validation: {
        applicantNameRequired: 'कृपया काल्पनिक आवेदक का नाम दर्ज करें।',
        districtRequired: 'कृपया नमूना ज़िला या क्षेत्र दर्ज करें।',
        yearsInvalid: 'कृपया मान्य वर्ष संख्या दर्ज करें (0 या अधिक)।',
        householdInvalid: 'परिवार के सदस्यों की संख्या कम से कम 1 होनी चाहिए।',
        occupationRequired: 'कृपया व्यवसाय श्रेणी चुनें।',
        incomeInvalid: 'कृपया मान्य वार्षिक आय राशि दर्ज करें।',
        purposeRequired: 'कृपया प्रमाण पत्र का उद्देश्य चुनें।',
        fixErrorsBanner: 'आगे बढ़ने से पहले चिह्नित फ़ील्ड ठीक करें।',
      },
      back: 'पीछे',
      next: 'आगे बढ़ें',
      saveDraft: 'ड्राफ़्ट सहेजें',
      submitDemo: 'डेमो आवेदन जमा करें',
      draftSavedToast: 'डेमो ड्राफ़्ट ब्राउज़र localStorage में सहेजा गया।',
      confirmTitle: 'डेमो आवेदन दर्ज किया गया',
      confirmSubtitle:
        'आपका सिम्युलेटेड आवेदन इस ब्राउज़र में स्थानीय रूप से सहेजा गया है। कोई वास्तविक सरकारी सबमिशन नहीं हुआ है।',
      referenceLabel: 'डेमो संदर्भ संख्या',
      viewInTracker: 'मेरे आवेदन में ट्रैक करें',
      startAnother: 'नया डेमो फ़ॉर्म तैयार करें',
      liveCheckerTitle: 'लाइव पूर्णता एवं नमूना नियम जांच',
    },
    checker: {
      sectionTitle: 'निर्धारित पात्रता एवं पूर्णता जांच',
      simulatedDisclaimer:
        'केवल काल्पनिक नमूना नियमों पर आधारित जांच — यह कोई आधिकारिक सरकारी निर्णय नहीं है।',
      completenessHeading: 'जानकारी की पूर्णता',
      completenessNote: 'जांचता है कि सभी आवश्यक फ़ॉर्म फ़ील्ड और नमूना दस्तावेज़ श्रेणियाँ भरी हैं या नहीं।',
      missingInfoHeading: 'अधूरी जानकारी',
      allInfoComplete: 'सभी आवश्यक नमूना फ़ील्ड और दस्तावेज़ श्रेणियाँ पूर्ण हैं।',
      sampleRulesHeading: 'काल्पनिक नमूना नियम मूल्यांकन',
      sampleRulesSub: 'अधूरी जानकारी से अलग निश्चित प्रोटोटाइप नियमों से मूल्यांकित।',
      ruleResidency: 'नमूना निवास नियम (≥ 1 वर्ष)',
      ruleResidencyPass: 'काल्पनिक ≥ 1 वर्ष नमूना दिशानिर्देश के अनुरूप',
      ruleResidencyFail: 'काल्पनिक 1 वर्ष नमूना सीमा से कम',
      ruleResidencyPending: 'निवास वर्ष दर्ज करना शेष',
      ruleIncome: 'नमूना आय श्रेणी नियम',
      ruleHousehold: 'नमूना परिवार सदस्य नियम (≥ 1 सदस्य)',
      ruleHouseholdPass: 'मान्य परिवार संख्या दर्ज की गई',
      ruleHouseholdFail: 'परिवार के सदस्यों की संख्या कम से कम 1 होनी चाहिए',
      ruleHouseholdPending: 'परिवार संख्या दर्ज करना शेष',
      verdicts: {
        incomplete_info: {
          label: 'अधूरी जानकारी',
          detail:
            'नमूना पात्रता नियमों के पूर्ण मूल्यांकन से पहले सभी छूटे फ़ील्ड और आवश्यक नमूना दस्तावेज़ श्रेणियाँ पूरी करें।',
        },
        meets_sample_rules: {
          label: 'काल्पनिक नमूना मानदंडों के अनुरूप',
          detail:
            'आपके काल्पनिक विवरण सिम्युलेटेड प्रोटोटाइप दिशानिर्देशों से मेल खाते हैं। वास्तविक नियम आधिकारिक पोर्टल पर जांचें।',
        },
        review_needed_sample: {
          label: 'काल्पनिक नमूना सीमा से बाहर — समीक्षा आवश्यक',
          detail:
            'सभी विवरण पूर्ण हैं, लेकिन एक या अधिक प्रविष्टियाँ काल्पनिक नमूना सीमा से बाहर हैं (आय > ₹8,00,000 या निवास < 1 वर्ष)।',
        },
      },
      incomeBrackets: {
        not_evaluated: 'नमूना श्रेणी देखने के लिए वार्षिक आय दर्ज करें',
        priority_sample: 'नमूना प्राथमिकता श्रेणी के भीतर (≤ ₹3,00,000)',
        standard_sample: 'नमूना सामान्य श्रेणी के भीतर (₹3,00,001 – ₹8,00,000)',
        above_sample_ceiling: 'काल्पनिक नमूना सीमा से अधिक (> ₹8,00,000)',
      },
      fieldLabels: {
        applicantName: 'आवेदक का पूरा नाम',
        district: 'नमूना ज़िला / क्षेत्र',
        yearsAtAddress: 'वर्तमान पते पर निवास वर्ष',
        householdSize: 'परिवार के सदस्यों की संख्या',
        occupation: 'व्यवसाय श्रेणी',
        annualIncome: 'घोषित वार्षिक आय',
        purpose: 'प्रमाण पत्र का उद्देश्य',
      },
    },
    documents: {
      title: 'दस्तावेज़ चेकलिस्ट (सिम्युलेटेड)',
      subtitle:
        'डेमो आय प्रमाण पत्र कार्यप्रवाह के लिए आवश्यक नमूना दस्तावेज़ श्रेणियाँ देखें और अपलोड स्थिति सिम्युलेट करें।',
      safetyNotice:
        'केवल सिम्युलेटेड अपलोड इंटरैक्शन। वास्तविक आधार कार्ड, बैंक स्टेटमेंट या व्यक्तिगत फ़ाइलें अपलोड न करें — सर्वर पर कुछ भी सहेजा नहीं जाता।',
      linkedAppLabel: 'चेकलिस्ट लिंक की गई है:',
      standaloneMode: 'वर्तमान आवेदन ड्राफ़्ट',
      requiredLabel: '100% पूर्णता के लिए आवश्यक',
      optionalLabel: 'वैकल्पिक नमूना स्लॉट',
      uploadedState: 'अपलोड चिह्नित (सिम्युलेटेड)',
      notUploadedState: 'अपलोड नहीं किया गया',
      simulateUpload: 'अपलोड सिम्युलेट करें',
      replaceSimulated: 'नमूना फ़ाइल बदलें',
      removeSimulated: 'हटाएँ',
      fileLabel: 'सिम्युलेटेड संलग्नक',
      summaryReady: 'आवश्यक नमूना श्रेणियाँ तैयार चिह्नित',
      ofRequired: 'में से',
    },
    tracker: {
      title: 'मेरे आवेदन (डेमो ट्रैकर)',
      subtitle:
        'अपने ब्राउज़र में सहेजी गई सिम्युलेटेड संदर्भ संख्याएँ, पूर्णता विवरण और अधिकारी डेमो टिप्पणियाँ ट्रैक करें।',
      searchPlaceholder: 'संदर्भ संख्या, आवेदक या ज़िले से खोजें...',
      allStatuses: 'सभी स्थितियाँ',
      emptyTitle: 'कोई मेल खाता डेमो आवेदन नहीं मिला',
      emptyBody: 'खोज फ़िल्टर बदलें या विज़ार्ड में नया डेमो आवेदन शुरू करें।',
      startFirst: 'डेमो आवेदन शुरू करें',
      refColumn: 'संदर्भ संख्या',
      applicantColumn: 'आवेदक एवं क्षेत्र',
      statusColumn: 'सिम्युलेटेड स्थिति',
      completenessColumn: 'पूर्णता',
      updatedColumn: 'अंतिम अपडेट',
      actionsColumn: 'क्रियाएँ',
      inspectBtn: 'विवरण देखें',
      resumeDraftBtn: 'ड्राफ़्ट जारी रखें',
      simulatedTag: 'सिम्युलेटेड डेमो रिकॉर्ड',
      detailTitle: 'सिम्युलेटेड आवेदन रिकॉर्ड',
      timelineHeading: 'डेमो कार्यप्रवाह चरण',
      officerRemarksHeading: 'अधिकारी डेमो टिप्पणियाँ',
      noRemarks: 'अभी कोई सिम्युलेटेड अधिकारी टिप्पणी दर्ज नहीं है।',
      householdSummary: 'काल्पनिक आवेदक एवं परिवार विवरण',
      documentsSummary: 'सिम्युलेटेड दस्तावेज़ श्रेणियाँ',
    },
    officer: {
      title: 'अधिकारी डैशबोर्ड (डेमो भूमिका)',
      subtitle:
        'देखें कि सार्वजनिक कार्यालय सिम्युलेटेड आवेदनों की समीक्षा कैसे करता है, अधूरी जानकारी पहचानता है और डेमो स्थिति बदलता है।',
      simulatedBanner:
        'सिम्युलेटेड अधिकारी दृश्य — नीचे सभी रिकॉर्ड, टिप्पणियाँ और स्थिति परिवर्तन स्थानीय रूप से सहेजे गए काल्पनिक प्रोटोटाइप सिमुलेशन हैं।',
      searchPlaceholder: 'संदर्भ संख्या, नाम या क्षेत्र से फ़िल्टर करें...',
      filterAll: 'सभी रिकॉर्ड',
      filterIncomplete: 'अधूरी जानकारी (<100%)',
      filterComplete: 'पूर्ण (100%)',
      queueHeading: 'सिम्युलेटेड आवेदन कतार',
      emptyQueue: 'वर्तमान फ़िल्टर से कोई सिम्युलेटेड आवेदन मेल नहीं खाता।',
      selectPrompt: 'विवरण देखने और स्थिति अपडेट करने के लिए कतार से एक सिम्युलेटेड आवेदन चुनें।',
      detailHeading: 'सिम्युलेटेड केस निरीक्षक',
      updateStatusHeading: 'डेमो आवेदन स्थिति अपडेट करें',
      statusLabel: 'सिम्युलेटेड स्थिति',
      remarksLabel: 'सिम्युलेटेड अधिकारी टिप्पणी',
      remarksPlaceholder: 'अधूरे नमूना दस्तावेज़ या अगले सिम्युलेटेड चरण के बारे में स्पष्ट टिप्पणी लिखें...',
      saveDecisionBtn: 'डेमो स्थिति अपडेट सहेजें',
      updatedSuccess: 'डेमो स्थिति और टिप्पणी ब्राउज़र में अपडेट हो गई।',
      missingItemsLabel: 'पहचानी गई अधूरी जानकारी',
      noMissingItems: 'कोई आवश्यक फ़ील्ड या नमूना दस्तावेज़ श्रेणी अधूरी नहीं है।',
    },
    analytics: {
      title: 'प्रोटोटाइप विश्लेषण',
      subtitle:
        'आपके ब्राउज़र में सहेजे गए सिम्युलेटेड डेमो आवेदनों से सीधे गणना किए गए लाइव आँकड़े।',
      simulatedNote: 'सभी आँकड़े केवल स्थानीय सिम्युलेटेड डेमो रिकॉर्ड दर्शाते हैं — वास्तविक सरकारी आँकड़े नहीं।',
      totalRecords: 'कुल डेमो रिकॉर्ड',
      avgCompleteness: 'औसत पूर्णता',
      readyForReview: '100% पूर्ण मामले',
      needsMoreInfo: 'अतिरिक्त जानकारी आवश्यक',
      statusBreakdownTitle: 'सिम्युलेटेड स्थिति के अनुसार आवेदन',
      completenessDistributionTitle: 'पूर्णता तैयारी वितरण',
      sampleEligibilityBreakdownTitle: 'निर्धारित नमूना नियम वितरण',
      bucketComplete: 'पूर्ण (100%)',
      bucketPartial: 'प्रगति में (60–99%)',
      bucketEarly: 'प्रारंभिक ड्राफ़्ट (<60%)',
      recordsUnit: 'रिकॉर्ड',
      emptyAnalytics: 'कोई डेमो रिकॉर्ड उपलब्ध नहीं है। विश्लेषण देखने के लिए डेमो डेटा रीसेट करें या नया आवेदन जोड़ें।',
      liveCalculationNote: 'आवेदन जमा करने, चेकलिस्ट बदलने या अधिकारी डैशबोर्ड में स्थिति अपडेट करने पर आँकड़े स्वतः अपडेट होते हैं।',
    },
    support: {
      title: 'सहायता एवं समर्थन',
      subtitle:
        'प्रोटोटाइप उपयोग मार्गदर्शन, नमूना हेल्पलाइन प्लेसहोल्डर और सुरक्षा अनुस्मारक देखें।',
      helplineCardTitle: 'डेमो हेल्पलाइन प्लेसहोल्डर',
      helplineCardDesc:
        'नीचे प्रदर्शन के लिए स्पष्ट रूप से चिह्नित प्लेसहोल्डर दिया गया है। वास्तविक उपयोग से पहले इसे सत्यापित आधिकारिक हेल्पलाइन से बदलें।',
      officeHoursTitle: 'नमूना सेवा समय (प्लेसहोल्डर)',
      officeHoursValue: 'सोमवार – शुक्रवार, 09:30 – 17:30 (नमूना प्लेसहोल्डर)',
      guideTopicsTitle: 'सामान्य मार्गदर्शन विषय',
      guideTopics: [
        {
          title: 'आधिकारिक कार्यालय जाने से पहले तैयारी कैसे करें',
          body: 'आवश्यक दस्तावेज़ श्रेणियों को समझने के लिए आय प्रमाण पत्र विज़ार्ड और चेकलिस्ट का उपयोग करें, फिर अपने आधिकारिक पोर्टल पर सटीक नियम सत्यापित करें।',
        },
        {
          title: 'पूर्णता और पात्रता अलग-अलग क्यों दिखाई जाती हैं',
          body: 'दस्तावेज़ की कमी का अर्थ अपात्रता नहीं है। इन्हें अलग दिखाने से नागरिक पहले छूटी जानकारी पूरी कर सकते हैं।',
        },
        {
          title: 'डेटा खोए बिना भाषा बदलना',
          body: 'हेडर में कभी भी English, தமிழ் या हिन्दी चुनें। आपके सभी फ़ॉर्म विवरण, डेमो आवेदन और चैट सुरक्षित रहते हैं।',
        },
      ],
      askAssistantCta: 'AI नागरिक सहायक खोलें',
    },
    profile: {
      title: 'डेमो प्रोफ़ाइल एवं प्राथमिकताएँ',
      subtitle: 'अपने सिम्युलेटेड नागरिक खाते का विवरण, इंटरफ़ेस भाषा और स्थानीय प्रोटोटाइप डेटा प्रबंधित करें।',
      demoIdentityHeading: 'सिम्युलेटेड नागरिक प्रोफ़ाइल',
      displayNameLabel: 'डेमो नाम',
      accountIdLabel: 'सिम्युलेटेड खाता आईडी',
      districtLabel: 'डिफ़ॉल्ट नमूना क्षेत्र',
      contactLabel: 'प्लेसहोल्डर संपर्क',
      languageSectionTitle: 'भाषा प्राथमिकता',
      languageSectionDesc: 'सभी नेविगेशन, फ़ॉर्म, मार्गदर्शन, सत्यापन संदेश और सहायक उत्तर तुरंत अनुवादित करता है।',
      dataControlTitle: 'प्रोटोटाइप डेटा नियंत्रण',
      dataControlDesc: 'सभी आवेदन, चेकलिस्ट और चैट आपके ब्राउज़र में स्थानीय रूप से सहेजे जाते हैं। मूल काल्पनिक नमूना डेटा कभी भी रीसेट करें।',
      resetBtn: 'डेमो डेटा रीसेट करें',
      storedAppsCount: 'इस ब्राउज़र में सहेजे गए डेमो आवेदन',
    },
    statuses: {
      Draft: 'ड्राफ़्ट (Draft)',
      'Submitted (Demo)': 'जमा किया गया (डेमो)',
      'Under Review (Demo)': 'समीक्षाधीन (डेमो)',
      'More Information Required (Demo)': 'अतिरिक्त जानकारी आवश्यक (डेमो)',
    },
    occupations: {
      salaried: 'वेतनभोगी कर्मचारी',
      self_employed: 'स्वरोज़गार / लघु व्यवसाय',
      agriculture: 'कृषि एवं संबद्ध कार्य',
      daily_wage: 'दैनिक मज़दूरी / असंगठित क्षेत्र',
      student_dependent: 'छात्र / आश्रित परिवार',
      retired: 'सेवानिवृत्त / पेंशन परिवार',
    },
    purposes: {
      education: 'उच्च शिक्षा / प्रवेश',
      scholarship: 'छात्रवृत्ति मार्गदर्शन',
      welfare_preview: 'कल्याण योजना तैयारी',
      general_record: 'सामान्य नमूना रिकॉर्ड',
    },
  },
};
