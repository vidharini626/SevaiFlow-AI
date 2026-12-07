import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { LanguageCode } from '../data/knowledgeBase';
import {
  DEFAULT_DEMO_PROFILE,
  INITIAL_DEMO_APPLICATIONS,
  INITIAL_DEMO_NOTIFICATIONS,
  createFictionalSampleDraft,
  createInitialWizardDraft,
  generateDemoReferenceNumber,
} from '../data/demoData';
import { TRANSLATIONS } from '../i18n/translations';
import type { TranslationBundle } from '../i18n/translations';
import type {
  AppPage,
  ApplicationStatus,
  ChatMessage,
  DemoApplication,
  DemoNotification,
  DemoProfile,
  WizardDraft,
} from '../types';
import { parseNullableNumber } from '../utils/eligibility';

const STORAGE_KEY = 'sevaiflow_ai_demo_state_v1';

interface PersistedState {
  language: LanguageCode;
  applications: DemoApplication[];
  wizardDraft: WizardDraft;
  notifications: DemoNotification[];
  chatMessages: ChatMessage[];
}

function safeLoadState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        language: 'en',
        applications: INITIAL_DEMO_APPLICATIONS,
        wizardDraft: createInitialWizardDraft(),
        notifications: INITIAL_DEMO_NOTIFICATIONS,
        chatMessages: [],
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const lang: LanguageCode =
      parsed.language === 'en' || parsed.language === 'ta' || parsed.language === 'hi'
        ? parsed.language
        : 'en';
    const applications = Array.isArray(parsed.applications)
      ? parsed.applications
      : INITIAL_DEMO_APPLICATIONS;
    const wizardDraft =
      parsed.wizardDraft && typeof parsed.wizardDraft === 'object'
        ? { ...createInitialWizardDraft(), ...parsed.wizardDraft }
        : createInitialWizardDraft();
    const notifications = Array.isArray(parsed.notifications)
      ? parsed.notifications
      : INITIAL_DEMO_NOTIFICATIONS;
    const chatMessages = Array.isArray(parsed.chatMessages) ? parsed.chatMessages : [];
    return { language: lang, applications, wizardDraft, notifications, chatMessages };
  } catch {
    return {
      language: 'en',
      applications: INITIAL_DEMO_APPLICATIONS,
      wizardDraft: createInitialWizardDraft(),
      notifications: INITIAL_DEMO_NOTIFICATIONS,
      chatMessages: [],
    };
  }
}

interface AppContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: TranslationBundle;
  currentPage: AppPage;
  setCurrentPage: (page: AppPage) => void;
  profile: DemoProfile;
  applications: DemoApplication[];
  wizardDraft: WizardDraft;
  notifications: DemoNotification[];
  chatMessages: ChatMessage[];
  toastMessage: string | null;
  showToast: (msg: string) => void;
  selectedTrackerAppId: string | null;
  setSelectedTrackerAppId: (id: string | null) => void;
  updateWizardDraft: (patch: Partial<WizardDraft>) => void;
  toggleWizardDoc: (categoryId: string, simulatedFileName?: string) => void;
  loadSampleIntoWizard: () => void;
  resetWizardDraft: () => void;
  loadApplicationIntoWizard: (appId: string) => void;
  saveWizardAsDraft: () => DemoApplication;
  submitWizardApplication: () => DemoApplication;
  updateApplicationStatus: (
    appId: string,
    status: ApplicationStatus,
    officerNotes: string
  ) => void;
  toggleApplicationDoc: (
    appId: string,
    categoryId: string,
    simulatedFileName?: string
  ) => void;
  markAllNotificationsRead: () => void;
  addChatMessage: (msg: ChatMessage) => void;
  clearChatHistory: () => void;
  resetAllDemoData: () => void;
  prefillAssistantPrompt: string | null;
  setPrefillAssistantPrompt: (prompt: string | null) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const initial = useMemo(() => safeLoadState(), []);

  const [language, setLanguageState] = useState<LanguageCode>(initial.language);
  const [currentPage, setCurrentPage] = useState<AppPage>('landing');
  const [applications, setApplications] = useState<DemoApplication[]>(initial.applications);
  const [wizardDraft, setWizardDraft] = useState<WizardDraft>(initial.wizardDraft);
  const [notifications, setNotifications] = useState<DemoNotification[]>(
    initial.notifications
  );
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initial.chatMessages);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedTrackerAppId, setSelectedTrackerAppId] = useState<string | null>(null);
  const [prefillAssistantPrompt, setPrefillAssistantPrompt] = useState<string | null>(null);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    try {
      const payload: PersistedState = {
        language,
        applications,
        wizardDraft,
        notifications,
        chatMessages,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors gracefully in restricted iframe contexts.
    }
  }, [language, applications, wizardDraft, notifications, chatMessages]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
  };

  const updateWizardDraft = (patch: Partial<WizardDraft>) => {
    setWizardDraft((prev) => ({ ...prev, ...patch }));
  };

  const toggleWizardDoc = (categoryId: string, simulatedFileName?: string) => {
    setWizardDraft((prev) => {
      const existing = prev.documents[categoryId];
      const nextUploaded = simulatedFileName ? true : !existing?.uploaded;
      return {
        ...prev,
        documents: {
          ...prev.documents,
          [categoryId]: {
            categoryId,
            uploaded: nextUploaded,
            simulatedFileName: nextUploaded
              ? simulatedFileName || `sample_${categoryId}_placeholder.pdf`
              : undefined,
            uploadedAt: nextUploaded ? new Date().toISOString() : undefined,
          },
        },
      };
    });
  };

  const loadSampleIntoWizard = () => {
    setWizardDraft(createFictionalSampleDraft());
  };

  const resetWizardDraft = () => {
    setWizardDraft(createInitialWizardDraft());
  };

  const loadApplicationIntoWizard = (appId: string) => {
    const found = applications.find((a) => a.id === appId);
    if (!found) return;
    setWizardDraft({
      editingAppId: found.id,
      currentStep: 1,
      applicantName: found.applicantName,
      district: found.district,
      wardOrBlock: found.wardOrBlock,
      contactPlaceholder: found.contactPlaceholder,
      yearsAtAddress:
        found.yearsAtAddress !== null ? String(found.yearsAtAddress) : '',
      householdSize: found.householdSize !== null ? String(found.householdSize) : '',
      occupation: found.occupation,
      annualIncome: found.annualIncome !== null ? String(found.annualIncome) : '',
      purpose: found.purpose,
      documents: { ...found.documents },
    });
    setCurrentPage('apply');
  };

  const upsertFromWizard = (targetStatus: ApplicationStatus): DemoApplication => {
    const now = new Date().toISOString();
    const existing = wizardDraft.editingAppId
      ? applications.find((a) => a.id === wizardDraft.editingAppId)
      : undefined;

    const record: DemoApplication = {
      id: existing ? existing.id : `demo-app-${Date.now()}`,
      referenceNumber: existing
        ? existing.referenceNumber
        : generateDemoReferenceNumber(applications),
      serviceId: 'income_certificate',
      status: targetStatus,
      applicantName: wizardDraft.applicantName.trim() || 'Untitled Draft Applicant',
      district: wizardDraft.district.trim(),
      wardOrBlock: wizardDraft.wardOrBlock.trim(),
      contactPlaceholder: wizardDraft.contactPlaceholder.trim(),
      yearsAtAddress: parseNullableNumber(wizardDraft.yearsAtAddress),
      householdSize: parseNullableNumber(wizardDraft.householdSize),
      occupation: wizardDraft.occupation,
      annualIncome: parseNullableNumber(wizardDraft.annualIncome),
      purpose: wizardDraft.purpose,
      documents: { ...wizardDraft.documents },
      officerNotes: existing?.officerNotes ?? '',
      createdAt: existing ? existing.createdAt : now,
      updatedAt: now,
      isSimulated: true,
    };

    setApplications((prev) => {
      const idx = prev.findIndex((a) => a.id === record.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = record;
        return next;
      }
      return [record, ...prev];
    });

    return record;
  };

  const saveWizardAsDraft = (): DemoApplication => {
    const saved = upsertFromWizard('Draft');
    setWizardDraft((prev) => ({ ...prev, editingAppId: saved.id }));
    showToast(t.wizard.draftSavedToast);
    return saved;
  };

  const submitWizardApplication = (): DemoApplication => {
    const submitted = upsertFromWizard('Submitted (Demo)');
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        type: 'submitted',
        referenceNumber: submitted.referenceNumber,
        status: submitted.status,
        timestamp: submitted.updatedAt,
        read: false,
      },
      ...prev,
    ]);
    setWizardDraft(createInitialWizardDraft());
    return submitted;
  };

  const updateApplicationStatus = (
    appId: string,
    status: ApplicationStatus,
    officerNotes: string
  ) => {
    const now = new Date().toISOString();
    let updatedRef = '';
    setApplications((prev) =>
      prev.map((app) => {
        if (app.id !== appId) return app;
        updatedRef = app.referenceNumber;
        return {
          ...app,
          status,
          officerNotes: officerNotes.trim(),
          updatedAt: now,
        };
      })
    );
    if (updatedRef) {
      setNotifications((prev) => [
        {
          id: `notif-${Date.now()}`,
          type:
            status === 'More Information Required (Demo)'
              ? 'info_needed'
              : 'status_updated',
          referenceNumber: updatedRef,
          status,
          timestamp: now,
          read: false,
        },
        ...prev,
      ]);
    }
  };

  const toggleApplicationDoc = (
    appId: string,
    categoryId: string,
    simulatedFileName?: string
  ) => {
    const now = new Date().toISOString();
    setApplications((prev) =>
      prev.map((app) => {
        if (app.id !== appId) return app;
        const existing = app.documents[categoryId];
        const nextUploaded = simulatedFileName ? true : !existing?.uploaded;
        return {
          ...app,
          updatedAt: now,
          documents: {
            ...app.documents,
            [categoryId]: {
              categoryId,
              uploaded: nextUploaded,
              simulatedFileName: nextUploaded
                ? simulatedFileName || `sample_${categoryId}_placeholder.pdf`
                : undefined,
              uploadedAt: nextUploaded ? now : undefined,
            },
          },
        };
      })
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const addChatMessage = (msg: ChatMessage) => {
    setChatMessages((prev) => [...prev, msg]);
  };

  const clearChatHistory = () => {
    setChatMessages([]);
  };

  const resetAllDemoData = () => {
    setApplications(INITIAL_DEMO_APPLICATIONS);
    setWizardDraft(createInitialWizardDraft());
    setNotifications(INITIAL_DEMO_NOTIFICATIONS);
    setChatMessages([]);
    setSelectedTrackerAppId(null);
    showToast(t.profileMenu.resetSuccess);
  };

  const value: AppContextValue = {
    language,
    setLanguage,
    t,
    currentPage,
    setCurrentPage,
    profile: DEFAULT_DEMO_PROFILE,
    applications,
    wizardDraft,
    notifications,
    chatMessages,
    toastMessage,
    showToast,
    selectedTrackerAppId,
    setSelectedTrackerAppId,
    updateWizardDraft,
    toggleWizardDoc,
    loadSampleIntoWizard,
    resetWizardDraft,
    loadApplicationIntoWizard,
    saveWizardAsDraft,
    submitWizardApplication,
    updateApplicationStatus,
    toggleApplicationDoc,
    markAllNotificationsRead,
    addChatMessage,
    clearChatHistory,
    resetAllDemoData,
    prefillAssistantPrompt,
    setPrefillAssistantPrompt,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
