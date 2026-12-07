import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Save,
  Search,
  ShieldAlert,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SAMPLE_DOCUMENT_CATEGORIES } from '../data/knowledgeBase';
import type { ApplicationStatus } from '../types';
import {
  appToEvaluatable,
  evaluateApplication,
  formatINR,
} from '../utils/eligibility';
import { StatusLabel, formatShortDate } from '../components/BrandMark';

const STATUS_CHOICES: ApplicationStatus[] = [
  'Draft',
  'Submitted (Demo)',
  'Under Review (Demo)',
  'More Information Required (Demo)',
];

type CompletenessFilter = 'all' | 'incomplete' | 'complete';

export function OfficerDashboardPage() {
  const { t, language, applications, updateApplicationStatus, showToast } =
    useApp();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<ApplicationStatus | 'ALL'>(
    'ALL'
  );
  const [compFilter, setCompFilter] = useState<CompletenessFilter>('all');
  const [selectedId, setSelectedId] = useState<string | null>(
    applications[0]?.id ?? null
  );

  const [editStatus, setEditStatus] = useState<ApplicationStatus>(
    'Under Review (Demo)'
  );
  const [editRemarks, setEditRemarks] = useState('');

  const filteredQueue = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...applications]
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
      .filter((app) => {
        if (statusFilter !== 'ALL' && app.status !== statusFilter) return false;
        const ev = evaluateApplication(appToEvaluatable(app));
        if (compFilter === 'incomplete' && ev.completenessPercent === 100) {
          return false;
        }
        if (compFilter === 'complete' && ev.completenessPercent < 100) {
          return false;
        }
        if (!q) return true;
        return (
          app.referenceNumber.toLowerCase().includes(q) ||
          app.applicantName.toLowerCase().includes(q) ||
          app.district.toLowerCase().includes(q)
        );
      });
  }, [applications, search, statusFilter, compFilter]);

  const selectedApp = useMemo(
    () => applications.find((a) => a.id === selectedId) ?? null,
    [applications, selectedId]
  );

  useEffect(() => {
    if (selectedApp) {
      setEditStatus(selectedApp.status);
      setEditRemarks(selectedApp.officerNotes);
    }
  }, [selectedApp?.id]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedApp) return;
    updateApplicationStatus(selectedApp.id, editStatus, editRemarks);
    showToast(t.officer.updatedSuccess);
  };

  const docNameById = (id: string) =>
    SAMPLE_DOCUMENT_CATEGORIES.find((d) => d.id === id)?.title[language] ?? id;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2540]">
          {t.officer.title}
        </h1>
        <p className="mt-1.5 text-sm text-[#334E6F] max-w-2xl">
          {t.officer.subtitle}
        </p>
      </div>

      {/* Explicit Simulated Role Banner */}
      <div className="rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] p-4 flex items-start gap-3 text-xs sm:text-sm text-[#1E3A8A]">
        <ShieldAlert className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" />
        <p className="leading-relaxed font-medium">
          {t.officer.simulatedBanner}
        </p>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#5B6F87] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.officer.searchPlaceholder}
            aria-label={t.officer.searchPlaceholder}
            className="w-full h-10 pl-10 pr-4 rounded-lg border border-[#D0C9BC] bg-white text-sm text-[#0F2540] placeholder:text-[#94A3B8]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label={t.officer.statusLabel}
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as ApplicationStatus | 'ALL')
            }
            className="h-10 px-3 rounded-lg border border-[#D0C9BC] bg-white text-xs font-medium text-[#0F2540]"
          >
            <option value="ALL">{t.tracker.allStatuses}</option>
            {STATUS_CHOICES.map((st) => (
              <option key={st} value={st}>
                {t.statuses[st]}
              </option>
            ))}
          </select>

          <div
            role="group"
            aria-label="Completeness filter"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F4F2EC] border border-[#E5E1D8]"
          >
            {(
              [
                ['all', t.officer.filterAll],
                ['incomplete', t.officer.filterIncomplete],
                ['complete', t.officer.filterComplete],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setCompFilter(key)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  compFilter === key
                    ? 'bg-white text-[#0F2540] shadow-xs'
                    : 'text-[#5B6F87] hover:text-[#0F2540]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Master-Detail Officer Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Queue */}
        <section className="lg:col-span-5 rounded-xl bg-white border border-[#E5E1D8] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#E5E1D8] bg-[#FAF9F6] flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#0F2540]">
              {t.officer.queueHeading}
            </h2>
            <span className="font-mono text-xs tabular-nums text-[#5B6F87]">
              {filteredQueue.length}
            </span>
          </div>

          {filteredQueue.length === 0 ? (
            <p className="p-6 text-sm text-[#5B6F87] text-center">
              {t.officer.emptyQueue}
            </p>
          ) : (
            <div className="divide-y divide-[#E5E1D8] max-h-[640px] overflow-y-auto">
              {filteredQueue.map((app) => {
                const ev = evaluateApplication(appToEvaluatable(app));
                const active = selectedApp?.id === app.id;
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => setSelectedId(app.id)}
                    className={`w-full text-left p-4 transition-colors block ${
                      active ? 'bg-[#F4F2EC]' : 'hover:bg-[#FAF9F6]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#0F2540]">
                        {app.referenceNumber}
                      </span>
                      <span className="font-mono text-xs tabular-nums font-medium text-[#0F766E]">
                        {ev.completenessPercent}%
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#0F2540]">
                      {app.applicantName}
                    </p>
                    <p className="text-xs text-[#5B6F87] mt-0.5">
                      {app.district || '—'} ·{' '}
                      {formatShortDate(app.updatedAt, language)}
                    </p>
                    <div className="mt-2">
                      <StatusLabel status={app.status} />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Right Case Inspector + Status Controls */}
        <section className="lg:col-span-7 rounded-xl bg-white border border-[#E5E1D8] p-5 sm:p-6">
          {!selectedApp ? (
            <p className="py-12 text-center text-sm text-[#5B6F87]">
              {t.officer.selectPrompt}
            </p>
          ) : (
            (() => {
              const ev = evaluateApplication(appToEvaluatable(selectedApp));
              return (
                <div className="space-y-6">
                  <div className="pb-4 border-b border-[#E5E1D8]">
                    <p className="text-xs font-medium text-[#1D4ED8]">
                      {t.officer.detailHeading} · {t.tracker.simulatedTag}
                    </p>
                    <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                      <h2 className="text-xl font-semibold text-[#0F2540]">
                        {selectedApp.applicantName}
                      </h2>
                      <span className="font-mono text-xs tabular-nums text-[#5B6F87]">
                        {selectedApp.referenceNumber}
                      </span>
                    </div>
                    <div className="mt-2">
                      <StatusLabel status={selectedApp.status} />
                    </div>
                  </div>

                  {/* Applicant Fictional Details */}
                  <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                    <div>
                      <dt className="text-xs text-[#5B6F87]">
                        {t.wizard.fields.district}
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#0F2540]">
                        {selectedApp.district || '—'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#5B6F87]">
                        {t.wizard.fields.yearsAtAddress}
                      </dt>
                      <dd className="mt-0.5 font-mono tabular-nums text-[#0F2540]">
                        {selectedApp.yearsAtAddress ?? '—'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#5B6F87]">
                        {t.wizard.fields.householdSize}
                      </dt>
                      <dd className="mt-0.5 font-mono tabular-nums text-[#0F2540]">
                        {selectedApp.householdSize ?? '—'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#5B6F87]">
                        {t.wizard.fields.annualIncome}
                      </dt>
                      <dd className="mt-0.5 font-mono tabular-nums text-[#0F2540]">
                        {formatINR(selectedApp.annualIncome)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#5B6F87]">
                        {t.wizard.fields.occupation}
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#0F2540]">
                        {selectedApp.occupation
                          ? t.occupations[selectedApp.occupation]
                          : '—'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#5B6F87]">
                        {t.wizard.fields.purpose}
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#0F2540]">
                        {selectedApp.purpose
                          ? t.purposes[selectedApp.purpose]
                          : '—'}
                      </dd>
                    </div>
                  </dl>

                  {/* Missing Information Box */}
                  <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E5E1D8] space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xs font-semibold text-[#0F2540]">
                        {t.officer.missingItemsLabel}
                      </h3>
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#0F766E]">
                        {ev.completenessPercent}%
                      </span>
                    </div>

                    {ev.isComplete ? (
                      <p className="text-xs text-[#15803D] font-medium flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{t.officer.noMissingItems}</span>
                      </p>
                    ) : (
                      <ul className="space-y-1 text-xs text-[#92400E]">
                        {ev.missingFieldKeys.map((fk) => (
                          <li key={fk} className="flex items-center gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                            <span>{t.checker.fieldLabels[fk] ?? fk}</span>
                          </li>
                        ))}
                        {ev.missingDocIds.map((docId) => (
                          <li key={docId} className="flex items-center gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                            <span>{docNameById(docId)}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <p className="text-xs text-[#5B6F87] pt-1 border-t border-[#E5E1D8]">
                      {t.checker.verdicts[ev.verdict].label} —{' '}
                      {t.checker.incomeBrackets[ev.incomeBracket]}
                    </p>
                  </div>

                  {/* Officer Demo Status Update Form */}
                  <form
                    onSubmit={handleSave}
                    className="pt-4 border-t border-[#E5E1D8] space-y-4"
                  >
                    <h3 className="text-sm font-semibold text-[#0F2540]">
                      {t.officer.updateStatusHeading}
                    </h3>

                    <div>
                      <label
                        htmlFor="officer-status-select"
                        className="block text-xs font-medium text-[#334E6F] mb-1.5"
                      >
                        {t.officer.statusLabel}
                      </label>
                      <select
                        id="officer-status-select"
                        value={editStatus}
                        onChange={(e) =>
                          setEditStatus(e.target.value as ApplicationStatus)
                        }
                        className="w-full h-11 px-3 rounded-lg border border-[#D0C9BC] bg-white text-sm text-[#0F2540]"
                      >
                        {STATUS_CHOICES.map((st) => (
                          <option key={st} value={st}>
                            {t.statuses[st]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="officer-remarks-input"
                        className="block text-xs font-medium text-[#334E6F] mb-1.5"
                      >
                        {t.officer.remarksLabel}
                      </label>
                      <textarea
                        id="officer-remarks-input"
                        rows={3}
                        value={editRemarks}
                        onChange={(e) => setEditRemarks(e.target.value)}
                        placeholder={t.officer.remarksPlaceholder}
                        className="w-full p-3 rounded-lg border border-[#D0C9BC] bg-white text-sm text-[#0F2540] placeholder:text-[#94A3B8]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F2540] hover:bg-[#1B365D] text-white text-sm font-medium transition-colors whitespace-nowrap"
                    >
                      <Save className="w-4 h-4" />
                      <span>{t.officer.saveDecisionBtn}</span>
                    </button>
                  </form>
                </div>
              );
            })()
          )}
        </section>
      </div>
    </div>
  );
}
