import React, { useState } from 'react';
import {
  CheckCircle2,
  CircleDashed,
  FileCheck2,
  ShieldAlert,
  Trash2,
  Upload,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SAMPLE_DOCUMENT_CATEGORIES } from '../data/knowledgeBase';
import { formatShortDate } from '../components/BrandMark';

export function DocumentChecklistPage() {
  const {
    t,
    language,
    applications,
    wizardDraft,
    toggleWizardDoc,
    toggleApplicationDoc,
    showToast,
  } = useApp();

  const [selectedTarget, setSelectedTarget] = useState<string>('draft');

  const activeApp =
    selectedTarget === 'draft'
      ? null
      : applications.find((a) => a.id === selectedTarget) ?? null;

  const docsMap = activeApp ? activeApp.documents : wizardDraft.documents;

  const requiredCategories = SAMPLE_DOCUMENT_CATEGORIES.filter(
    (c) => c.requiredForIncomeCert
  );
  const readyRequiredCount = requiredCategories.filter(
    (c) => docsMap[c.id]?.uploaded
  ).length;

  const handleSimulateUpload = (categoryId: string) => {
    const fileName = `sample_${categoryId}_${Math.floor(100 + Math.random() * 899)}.pdf`;
    if (activeApp) {
      toggleApplicationDoc(activeApp.id, categoryId, fileName);
    } else {
      toggleWizardDoc(categoryId, fileName);
    }
    showToast(`${t.documents.uploadedState}: ${fileName}`);
  };

  const handleRemove = (categoryId: string) => {
    if (activeApp) {
      toggleApplicationDoc(activeApp.id, categoryId);
    } else {
      toggleWizardDoc(categoryId);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2540]">
            {t.documents.title}
          </h1>
          <p className="mt-1.5 text-sm text-[#334E6F] max-w-2xl">
            {t.documents.subtitle}
          </p>
        </div>

        <div className="w-full md:w-72">
          <label
            htmlFor="checklist-target"
            className="block text-xs font-medium text-[#5B6F87] mb-1.5"
          >
            {t.documents.linkedAppLabel}
          </label>
          <select
            id="checklist-target"
            value={selectedTarget}
            onChange={(e) => setSelectedTarget(e.target.value)}
            className="w-full h-10 px-3 rounded-lg border border-[#D0C9BC] bg-white text-sm text-[#0F2540]"
          >
            <option value="draft">{t.documents.standaloneMode}</option>
            {applications.map((app) => (
              <option key={app.id} value={app.id}>
                {app.referenceNumber} — {app.applicantName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Safety Notice */}
      <div className="rounded-xl bg-[#FFFBEB] border border-[#FDE68A] p-4 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-[#92400E] leading-relaxed">
          {t.documents.safetyNotice}
        </p>
      </div>

      {/* Progress Bar Summary */}
      <section className="rounded-xl bg-white border border-[#E5E1D8] p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-sm font-semibold text-[#0F2540]">
            <span className="font-mono tabular-nums text-[#0F766E]">
              {readyRequiredCount} {t.documents.ofRequired}{' '}
              {requiredCategories.length}
            </span>{' '}
            {t.documents.summaryReady}
          </p>
          <span className="font-mono text-sm font-semibold tabular-nums text-[#0F2540]">
            {Math.round((readyRequiredCount / requiredCategories.length) * 100)}%
          </span>
        </div>
        <div className="mt-3 w-full h-2 rounded-full bg-[#EFECE4] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#0F766E] transition-all duration-200"
            style={{
              width: `${Math.round(
                (readyRequiredCount / requiredCategories.length) * 100
              )}%`,
            }}
          />
        </div>
      </section>

      {/* Checklist Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SAMPLE_DOCUMENT_CATEGORIES.map((cat) => {
          const doc = docsMap[cat.id];
          const uploaded = Boolean(doc?.uploaded);

          return (
            <article
              key={cat.id}
              className="rounded-xl bg-white border border-[#E5E1D8] p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-base font-semibold text-[#0F2540]">
                      {cat.title[language]}
                    </h2>
                    <p className="mt-0.5 text-xs text-[#5B6F87]">
                      {cat.requiredForIncomeCert
                        ? t.documents.requiredLabel
                        : t.documents.optionalLabel}
                    </p>
                  </div>
                  {uploaded ? (
                    <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0" />
                  ) : (
                    <CircleDashed className="w-5 h-5 text-[#94A3B8] shrink-0" />
                  )}
                </div>

                <p className="mt-3 text-sm text-[#334E6F] leading-relaxed">
                  {cat.description[language]}
                </p>
                <p className="mt-2 text-xs text-[#5B6F87]">
                  {cat.examples[language]}
                </p>

                <div className="mt-4 pt-3 border-t border-[#E5E1D8]">
                  {uploaded ? (
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-[#15803D] flex items-center gap-1.5">
                        <FileCheck2 className="w-3.5 h-3.5" />
                        <span>{t.documents.uploadedState}</span>
                      </p>
                      {doc?.simulatedFileName && (
                        <p className="text-xs font-mono text-[#334E6F] truncate">
                          {t.documents.fileLabel}: {doc.simulatedFileName}
                        </p>
                      )}
                      {doc?.uploadedAt && (
                        <p className="text-[11px] font-mono tabular-nums text-[#5B6F87]">
                          {formatShortDate(doc.uploadedAt, language)}
                        </p>
                      )}
                    </div>
                  ) : (
                    <p className="text-xs font-medium text-[#B45309]">
                      {t.documents.notUploadedState}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => handleSimulateUpload(cat.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F2540] hover:bg-[#1B365D] text-white text-xs font-medium transition-colors whitespace-nowrap"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>
                    {uploaded
                      ? t.documents.replaceSimulated
                      : t.documents.simulateUpload}
                  </span>
                </button>
                {uploaded && (
                  <button
                    type="button"
                    onClick={() => handleRemove(cat.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E5E1D8] bg-white hover:bg-[#FEF2F2] hover:text-[#991B1B] text-xs font-medium text-[#334E6F] transition-colors whitespace-nowrap"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t.documents.removeSimulated}</span>
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
