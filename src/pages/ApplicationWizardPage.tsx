import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  FilePlus2,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SAMPLE_DOCUMENT_CATEGORIES } from '../data/knowledgeBase';
import type {
  CertificatePurpose,
  DemoApplication,
  OccupationType,
} from '../types';
import {
  draftToEvaluatable,
  evaluateApplication,
  formatINR,
  parseNullableNumber,
} from '../utils/eligibility';
import { EligibilityCheckerPanel } from '../components/EligibilityCheckerPanel';

const OCCUPATION_KEYS: OccupationType[] = [
  'salaried',
  'self_employed',
  'agriculture',
  'daily_wage',
  'student_dependent',
  'retired',
];

const PURPOSE_KEYS: CertificatePurpose[] = [
  'education',
  'scholarship',
  'welfare_preview',
  'general_record',
];

export function ApplicationWizardPage() {
  const {
    t,
    language,
    wizardDraft,
    updateWizardDraft,
    toggleWizardDoc,
    loadSampleIntoWizard,
    resetWizardDraft,
    saveWizardAsDraft,
    submitWizardApplication,
    setSelectedTrackerAppId,
    setCurrentPage,
  } = useApp();

  const [stepErrors, setStepErrors] = useState<Record<string, string>>({});
  const [submittedRecord, setSubmittedRecord] = useState<DemoApplication | null>(
    null
  );

  const evaluation = useMemo(
    () => evaluateApplication(draftToEvaluatable(wizardDraft)),
    [wizardDraft]
  );

  const validateStep = (step: number): boolean => {
    const errors: Record<string, string> = {};

    if (step === 1) {
      if (!wizardDraft.applicantName.trim()) {
        errors.applicantName = t.wizard.validation.applicantNameRequired;
      }
      if (!wizardDraft.district.trim()) {
        errors.district = t.wizard.validation.districtRequired;
      }
      const years = parseNullableNumber(wizardDraft.yearsAtAddress);
      if (years === null || years < 0) {
        errors.yearsAtAddress = t.wizard.validation.yearsInvalid;
      }
    }

    if (step === 2) {
      const size = parseNullableNumber(wizardDraft.householdSize);
      if (size === null || size < 1 || !Number.isInteger(size)) {
        errors.householdSize = t.wizard.validation.householdInvalid;
      }
      if (!wizardDraft.occupation) {
        errors.occupation = t.wizard.validation.occupationRequired;
      }
      const income = parseNullableNumber(wizardDraft.annualIncome);
      if (income === null || income < 0) {
        errors.annualIncome = t.wizard.validation.incomeInvalid;
      }
      if (!wizardDraft.purpose) {
        errors.purpose = t.wizard.validation.purposeRequired;
      }
    }

    setStepErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(wizardDraft.currentStep)) {
      updateWizardDraft({
        currentStep: Math.min(4, wizardDraft.currentStep + 1),
      });
    }
  };

  const handleBack = () => {
    setStepErrors({});
    updateWizardDraft({
      currentStep: Math.max(1, wizardDraft.currentStep - 1),
    });
  };

  const handleStepJump = (targetStep: number) => {
    if (targetStep < wizardDraft.currentStep) {
      setStepErrors({});
      updateWizardDraft({ currentStep: targetStep });
      return;
    }
    if (targetStep === wizardDraft.currentStep) return;
    if (validateStep(wizardDraft.currentStep)) {
      updateWizardDraft({ currentStep: targetStep });
    }
  };

  const handleSubmit = () => {
    const step1Valid = validateStep(1);
    if (!step1Valid) {
      updateWizardDraft({ currentStep: 1 });
      return;
    }
    const step2Valid = validateStep(2);
    if (!step2Valid) {
      updateWizardDraft({ currentStep: 2 });
      return;
    }
    const record = submitWizardApplication();
    setSubmittedRecord(record);
  };

  if (submittedRecord) {
    return (
      <div className="max-w-2xl mx-auto py-6">
        <div className="rounded-xl bg-white border border-[#E5E1D8] p-6 sm:p-8 text-center">
          <div className="w-12 h-12 rounded-full bg-[#F0FDF4] border border-[#BBF7D0] text-[#15803D] inline-flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-[#0F2540]">
            {t.wizard.confirmTitle}
          </h1>
          <p className="mt-2 text-sm text-[#334E6F] leading-relaxed max-w-lg mx-auto">
            {t.wizard.confirmSubtitle}
          </p>

          <div className="mt-6 p-4 rounded-lg bg-[#FAF9F6] border border-[#E5E1D8] inline-block min-w-[260px]">
            <p className="text-xs font-medium text-[#5B6F87]">
              {t.wizard.referenceLabel}
            </p>
            <p className="mt-1 text-xl font-mono font-semibold tabular-nums text-[#0F2540]">
              {submittedRecord.referenceNumber}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSelectedTrackerAppId(submittedRecord.id);
                setCurrentPage('applications');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F2540] hover:bg-[#1B365D] text-white text-sm font-medium transition-colors"
            >
              <span>{t.wizard.viewInTracker}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setSubmittedRecord(null);
                resetWizardDraft();
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-[#F4F2EC] text-[#0F2540] border border-[#D0C9BC] text-sm font-medium transition-colors"
            >
              <FilePlus2 className="w-4 h-4" />
              <span>{t.wizard.startAnother}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Heading & Sample Fill Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2540]">
            {t.wizard.title}
          </h1>
          <p className="mt-1.5 text-sm text-[#334E6F] max-w-2xl">
            {t.wizard.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              loadSampleIntoWizard();
              setStepErrors({});
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F4F2EC] hover:bg-[#E5E1D8] text-[#0F2540] text-xs font-medium transition-colors whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#0F766E]" />
            <span>{t.wizard.loadSampleBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              resetWizardDraft();
              setStepErrors({});
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-[#FAF9F6] text-[#5B6F87] border border-[#E5E1D8] text-xs font-medium transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.wizard.clearFormBtn}</span>
          </button>
        </div>
      </div>

      {/* Privacy & Fictional Data Notice */}
      <div className="rounded-xl bg-[#FFFBEB] border border-[#FDE68A] p-4 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-[#92400E] leading-relaxed">
          <strong className="font-semibold">{t.wizard.privacyBannerTitle}: </strong>
          <span>{t.wizard.privacyBannerBody}</span>
        </div>
      </div>

      {/* Multi-Step Progress Indicator */}
      <nav aria-label="Application wizard steps">
        <ol className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {t.wizard.steps.map((label, idx) => {
            const stepNum = idx + 1;
            const active = wizardDraft.currentStep === stepNum;
            const completed = wizardDraft.currentStep > stepNum;
            return (
              <li key={stepNum}>
                <button
                  type="button"
                  onClick={() => handleStepJump(stepNum)}
                  aria-current={active ? 'step' : undefined}
                  className={`w-full text-left p-3 rounded-lg border transition-colors ${
                    active
                      ? 'bg-[#0F2540] border-[#0F2540] text-white'
                      : completed
                      ? 'bg-white border-[#0F766E] text-[#0F2540] hover:bg-[#FAF9F6]'
                      : 'bg-white border-[#E5E1D8] text-[#5B6F87] hover:bg-[#FAF9F6]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                    <span>0{stepNum}</span>
                    {completed && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0F766E]" />
                    )}
                  </div>
                  <p className="mt-1 text-xs sm:text-sm font-medium truncate">
                    {label}
                  </p>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Main Split: Form Area + Live Deterministic Checker */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7 rounded-xl bg-white border border-[#E5E1D8] p-5 sm:p-6">
          {Object.keys(stepErrors).length > 0 && (
            <div
              role="alert"
              className="mb-5 p-3.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs font-medium text-[#991B1B]"
            >
              {t.wizard.validation.fixErrorsBanner}
            </div>
          )}

          {/* Step 1: Applicant Details */}
          {wizardDraft.currentStep === 1 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-[#0F2540]">
                  {t.wizard.step1Title}
                </h2>
                <p className="mt-1 text-sm text-[#5B6F87]">{t.wizard.step1Desc}</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="applicantName"
                    className="block text-sm font-medium text-[#0F2540] mb-1.5"
                  >
                    {t.wizard.fields.applicantName} *
                  </label>
                  <input
                    id="applicantName"
                    type="text"
                    value={wizardDraft.applicantName}
                    onChange={(e) => {
                      updateWizardDraft({ applicantName: e.target.value });
                      setStepErrors((prev) => ({ ...prev, applicantName: '' }));
                    }}
                    placeholder={t.wizard.fields.applicantNamePlaceholder}
                    className="w-full h-11 px-3.5 rounded-lg border border-[#D0C9BC] bg-white text-sm text-[#0F2540] placeholder:text-[#94A3B8]"
                  />
                  {stepErrors.applicantName && (
                    <p className="mt-1 text-xs text-[#B91C1C]">
                      {stepErrors.applicantName}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="district"
                      className="block text-sm font-medium text-[#0F2540] mb-1.5"
                    >
                      {t.wizard.fields.district} *
                    </label>
                    <input
                      id="district"
                      type="text"
                      value={wizardDraft.district}
                      onChange={(e) => {
                        updateWizardDraft({ district: e.target.value });
                        setStepErrors((prev) => ({ ...prev, district: '' }));
                      }}
                      placeholder={t.wizard.fields.districtPlaceholder}
                      className="w-full h-11 px-3.5 rounded-lg border border-[#D0C9BC] bg-white text-sm text-[#0F2540] placeholder:text-[#94A3B8]"
                    />
                    {stepErrors.district && (
                      <p className="mt-1 text-xs text-[#B91C1C]">
                        {stepErrors.district}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="wardOrBlock"
                      className="block text-sm font-medium text-[#0F2540] mb-1.5"
                    >
                      {t.wizard.fields.wardOrBlock}
                    </label>
                    <input
                      id="wardOrBlock"
                      type="text"
                      value={wizardDraft.wardOrBlock}
                      onChange={(e) =>
                        updateWizardDraft({ wardOrBlock: e.target.value })
                      }
                      placeholder={t.wizard.fields.wardOrBlockPlaceholder}
                      className="w-full h-11 px-3.5 rounded-lg border border-[#D0C9BC] bg-white text-sm text-[#0F2540] placeholder:text-[#94A3B8]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="yearsAtAddress"
                      className="block text-sm font-medium text-[#0F2540] mb-1.5"
                    >
                      {t.wizard.fields.yearsAtAddress} *
                    </label>
                    <input
                      id="yearsAtAddress"
                      type="number"
                      min={0}
                      max={100}
                      step={0.5}
                      value={wizardDraft.yearsAtAddress}
                      onChange={(e) => {
                        updateWizardDraft({ yearsAtAddress: e.target.value });
                        setStepErrors((prev) => ({
                          ...prev,
                          yearsAtAddress: '',
                        }));
                      }}
                      placeholder="e.g., 4"
                      className="w-full h-11 px-3.5 rounded-lg border border-[#D0C9BC] bg-white text-sm font-mono tabular-nums text-[#0F2540]"
                    />
                    <p className="mt-1 text-xs text-[#5B6F87]">
                      {t.wizard.fields.yearsAtAddressHint}
                    </p>
                    {stepErrors.yearsAtAddress && (
                      <p className="mt-1 text-xs text-[#B91C1C]">
                        {stepErrors.yearsAtAddress}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contactPlaceholder"
                      className="block text-sm font-medium text-[#0F2540] mb-1.5"
                    >
                      {t.wizard.fields.contactPlaceholder}
                    </label>
                    <input
                      id="contactPlaceholder"
                      type="text"
                      value={wizardDraft.contactPlaceholder}
                      onChange={(e) =>
                        updateWizardDraft({ contactPlaceholder: e.target.value })
                      }
                      placeholder="citizen.demo@example.test"
                      className="w-full h-11 px-3.5 rounded-lg border border-[#D0C9BC] bg-white text-sm text-[#0F2540] placeholder:text-[#94A3B8]"
                    />
                    <p className="mt-1 text-xs text-[#5B6F87]">
                      {t.wizard.fields.contactPlaceholderHint}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Household & Income */}
          {wizardDraft.currentStep === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-[#0F2540]">
                  {t.wizard.step2Title}
                </h2>
                <p className="mt-1 text-sm text-[#5B6F87]">{t.wizard.step2Desc}</p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="householdSize"
                      className="block text-sm font-medium text-[#0F2540] mb-1.5"
                    >
                      {t.wizard.fields.householdSize} *
                    </label>
                    <input
                      id="householdSize"
                      type="number"
                      min={1}
                      max={25}
                      step={1}
                      value={wizardDraft.householdSize}
                      onChange={(e) => {
                        updateWizardDraft({ householdSize: e.target.value });
                        setStepErrors((prev) => ({ ...prev, householdSize: '' }));
                      }}
                      placeholder="e.g., 4"
                      className="w-full h-11 px-3.5 rounded-lg border border-[#D0C9BC] bg-white text-sm font-mono tabular-nums text-[#0F2540]"
                    />
                    {stepErrors.householdSize && (
                      <p className="mt-1 text-xs text-[#B91C1C]">
                        {stepErrors.householdSize}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="occupation"
                      className="block text-sm font-medium text-[#0F2540] mb-1.5"
                    >
                      {t.wizard.fields.occupation} *
                    </label>
                    <select
                      id="occupation"
                      value={wizardDraft.occupation}
                      onChange={(e) => {
                        updateWizardDraft({
                          occupation: e.target.value as OccupationType | '',
                        });
                        setStepErrors((prev) => ({ ...prev, occupation: '' }));
                      }}
                      className="w-full h-11 px-3 rounded-lg border border-[#D0C9BC] bg-white text-sm text-[#0F2540]"
                    >
                      <option value="">{t.wizard.fields.selectOption}</option>
                      {OCCUPATION_KEYS.map((key) => (
                        <option key={key} value={key}>
                          {t.occupations[key]}
                        </option>
                      ))}
                    </select>
                    {stepErrors.occupation && (
                      <p className="mt-1 text-xs text-[#B91C1C]">
                        {stepErrors.occupation}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="annualIncome"
                    className="block text-sm font-medium text-[#0F2540] mb-1.5"
                  >
                    {t.wizard.fields.annualIncome} *
                  </label>
                  <input
                    id="annualIncome"
                    type="number"
                    min={0}
                    step={1000}
                    value={wizardDraft.annualIncome}
                    onChange={(e) => {
                      updateWizardDraft({ annualIncome: e.target.value });
                      setStepErrors((prev) => ({ ...prev, annualIncome: '' }));
                    }}
                    placeholder="e.g., 265000"
                    className="w-full h-11 px-3.5 rounded-lg border border-[#D0C9BC] bg-white text-sm font-mono tabular-nums text-[#0F2540]"
                  />
                  <p className="mt-1 text-xs text-[#5B6F87]">
                    {t.wizard.fields.annualIncomeHint}
                  </p>
                  {stepErrors.annualIncome && (
                    <p className="mt-1 text-xs text-[#B91C1C]">
                      {stepErrors.annualIncome}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="purpose"
                    className="block text-sm font-medium text-[#0F2540] mb-1.5"
                  >
                    {t.wizard.fields.purpose} *
                  </label>
                  <select
                    id="purpose"
                    value={wizardDraft.purpose}
                    onChange={(e) => {
                      updateWizardDraft({
                        purpose: e.target.value as CertificatePurpose | '',
                      });
                      setStepErrors((prev) => ({ ...prev, purpose: '' }));
                    }}
                    className="w-full h-11 px-3 rounded-lg border border-[#D0C9BC] bg-white text-sm text-[#0F2540]"
                  >
                    <option value="">{t.wizard.fields.selectOption}</option>
                    {PURPOSE_KEYS.map((key) => (
                      <option key={key} value={key}>
                        {t.purposes[key]}
                      </option>
                    ))}
                  </select>
                  {stepErrors.purpose && (
                    <p className="mt-1 text-xs text-[#B91C1C]">
                      {stepErrors.purpose}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Sample Document Categories */}
          {wizardDraft.currentStep === 3 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-[#0F2540]">
                  {t.wizard.step3Title}
                </h2>
                <p className="mt-1 text-sm text-[#5B6F87]">{t.wizard.step3Desc}</p>
              </div>

              <div className="divide-y divide-[#E5E1D8] border-t border-b border-[#E5E1D8]">
                {SAMPLE_DOCUMENT_CATEGORIES.map((cat) => {
                  const docState = wizardDraft.documents[cat.id];
                  const uploaded = Boolean(docState?.uploaded);
                  return (
                    <div
                      key={cat.id}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs text-[#5B6F87]">
                          <span className="font-medium text-[#0F2540] text-sm">
                            {cat.title[language]}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {cat.requiredForIncomeCert
                              ? t.documents.requiredLabel
                              : t.documents.optionalLabel}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#5B6F87] leading-relaxed">
                          {cat.examples[language]}
                        </p>
                        {uploaded && docState?.simulatedFileName && (
                          <p className="mt-1.5 text-xs font-mono text-[#0F766E] flex items-center gap-1.5">
                            <FileCheck2 className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate">
                              {docState.simulatedFileName}
                            </span>
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {uploaded ? (
                          <button
                            type="button"
                            onClick={() => toggleWizardDoc(cat.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E5E1D8] bg-white hover:bg-[#FEF2F2] hover:text-[#991B1B] text-xs font-medium text-[#334E6F] transition-colors whitespace-nowrap"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>{t.documents.removeSimulated}</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              toggleWizardDoc(
                                cat.id,
                                `sample_${cat.id}_placeholder.pdf`
                              )
                            }
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-medium transition-colors whitespace-nowrap"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            <span>{t.documents.simulateUpload}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 4: Review & Confirm */}
          {wizardDraft.currentStep === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-[#0F2540]">
                  {t.wizard.step4Title}
                </h2>
                <p className="mt-1 text-sm text-[#5B6F87]">{t.wizard.step4Desc}</p>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm border-t border-b border-[#E5E1D8] py-5">
                <div>
                  <dt className="text-xs text-[#5B6F87]">
                    {t.wizard.fields.applicantName}
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#0F2540]">
                    {wizardDraft.applicantName || '—'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#5B6F87]">
                    {t.wizard.fields.district}
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#0F2540]">
                    {wizardDraft.district || '—'}
                    {wizardDraft.wardOrBlock ? ` · ${wizardDraft.wardOrBlock}` : ''}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#5B6F87]">
                    {t.wizard.fields.yearsAtAddress}
                  </dt>
                  <dd className="mt-0.5 font-mono tabular-nums font-medium text-[#0F2540]">
                    {wizardDraft.yearsAtAddress || '—'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#5B6F87]">
                    {t.wizard.fields.householdSize}
                  </dt>
                  <dd className="mt-0.5 font-mono tabular-nums font-medium text-[#0F2540]">
                    {wizardDraft.householdSize || '—'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#5B6F87]">
                    {t.wizard.fields.occupation}
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#0F2540]">
                    {wizardDraft.occupation
                      ? t.occupations[wizardDraft.occupation]
                      : '—'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#5B6F87]">
                    {t.wizard.fields.annualIncome}
                  </dt>
                  <dd className="mt-0.5 font-mono tabular-nums font-medium text-[#0F2540]">
                    {formatINR(parseNullableNumber(wizardDraft.annualIncome))}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs text-[#5B6F87]">
                    {t.wizard.fields.purpose}
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#0F2540]">
                    {wizardDraft.purpose ? t.purposes[wizardDraft.purpose] : '—'}
                  </dd>
                </div>
              </dl>

              <div>
                <p className="text-xs font-semibold text-[#0F2540] mb-2">
                  {t.tracker.documentsSummary}
                </p>
                <ul className="space-y-1.5 text-xs">
                  {SAMPLE_DOCUMENT_CATEGORIES.map((cat) => {
                    const ready = Boolean(wizardDraft.documents[cat.id]?.uploaded);
                    return (
                      <li
                        key={cat.id}
                        className="flex items-center justify-between gap-2 py-1"
                      >
                        <span className="text-[#334E6F]">
                          {cat.title[language]}
                        </span>
                        <span
                          className={`font-medium ${
                            ready ? 'text-[#15803D]' : 'text-[#B45309]'
                          }`}
                        >
                          {ready
                            ? t.documents.uploadedState
                            : t.documents.notUploadedState}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          )}

          {/* Wizard Footer Controls */}
          <div className="mt-8 pt-5 border-t border-[#E5E1D8] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {wizardDraft.currentStep > 1 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#D0C9BC] bg-white hover:bg-[#FAF9F6] text-sm font-medium text-[#0F2540] transition-colors whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{t.wizard.back}</span>
                </button>
              )}
              <button
                type="button"
                onClick={saveWizardAsDraft}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#F4F2EC] hover:bg-[#E5E1D8] text-sm font-medium text-[#0F2540] transition-colors whitespace-nowrap"
              >
                <Save className="w-4 h-4 text-[#5B6F87]" />
                <span>{t.wizard.saveDraft}</span>
              </button>
            </div>

            {wizardDraft.currentStep < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#0F2540] hover:bg-[#1B365D] text-white text-sm font-medium transition-colors whitespace-nowrap"
              >
                <span>{t.wizard.next}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-medium transition-colors whitespace-nowrap"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{t.wizard.submitDemo}</span>
              </button>
            )}
          </div>
        </div>

        {/* Live Deterministic Completeness & Eligibility Checker */}
        <div className="xl:col-span-5">
          <EligibilityCheckerPanel evaluation={evaluation} />
        </div>
      </div>
    </div>
  );
}
