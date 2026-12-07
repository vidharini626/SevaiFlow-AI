import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  FilePlus2,
  Search,
  X,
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
import { EligibilityCheckerPanel } from '../components/EligibilityCheckerPanel';

const STATUS_OPTIONS: Array<ApplicationStatus | 'ALL'> = [
  'ALL',
  'Draft',
  'Submitted (Demo)',
  'Under Review (Demo)',
  'More Information Required (Demo)',
];

const WORKFLOW_STAGES: ApplicationStatus[] = [
  'Draft',
  'Submitted (Demo)',
  'Under Review (Demo)',
  'More Information Required (Demo)',
];

export function ApplicationsTrackerPage() {
  const {
    t,
    language,
    applications,
    selectedTrackerAppId,
    setSelectedTrackerAppId,
    loadApplicationIntoWizard,
    setCurrentPage,
  } = useApp();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<ApplicationStatus | 'ALL'>(
    'ALL'
  );

  const filteredApps = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...applications]
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
      .filter((app) => {
        if (statusFilter !== 'ALL' && app.status !== statusFilter) return false;
        if (!q) return true;
        return (
          app.referenceNumber.toLowerCase().includes(q) ||
          app.applicantName.toLowerCase().includes(q) ||
          app.district.toLowerCase().includes(q)
        );
      });
  }, [applications, search, statusFilter]);

  const selectedApp = useMemo(
    () => applications.find((a) => a.id === selectedTrackerAppId) ?? null,
    [applications, selectedTrackerAppId]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2540]">
            {t.tracker.title}
          </h1>
          <p className="mt-1.5 text-sm text-[#334E6F] max-w-2xl">
            {t.tracker.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCurrentPage('apply')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F2540] hover:bg-[#1B365D] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
        >
          <FilePlus2 className="w-4 h-4" />
          <span>{t.tracker.startFirst}</span>
        </button>
      </div>

      {/* Search & Status Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#5B6F87] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.tracker.searchPlaceholder}
            aria-label={t.tracker.searchPlaceholder}
            className="w-full h-10 pl-10 pr-4 rounded-lg border border-[#D0C9BC] bg-white text-sm text-[#0F2540] placeholder:text-[#94A3B8]"
          />
        </div>

        <div
          role="group"
          aria-label="Filter applications by simulated status"
          className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#F4F2EC] border border-[#E5E1D8]"
        >
          {STATUS_OPTIONS.map((opt) => {
            const active = statusFilter === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setStatusFilter(opt)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-white text-[#0F2540] shadow-xs'
                    : 'text-[#5B6F87] hover:text-[#0F2540]'
                }`}
              >
                {opt === 'ALL' ? t.tracker.allStatuses : t.statuses[opt]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Applications Table */}
      <section className="rounded-xl bg-white border border-[#E5E1D8] overflow-hidden">
        {filteredApps.length === 0 ? (
          <div className="p-10 text-center">
            <h2 className="text-base font-semibold text-[#0F2540]">
              {t.tracker.emptyTitle}
            </h2>
            <p className="mt-1 text-sm text-[#5B6F87]">{t.tracker.emptyBody}</p>
            <button
              type="button"
              onClick={() => setCurrentPage('apply')}
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F2540] hover:bg-[#1B365D] text-white text-sm font-medium"
            >
              {t.tracker.startFirst}
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E5E1D8] bg-[#FAF9F6] text-xs font-medium text-[#5B6F87]">
                  <th className="py-3 px-5">{t.tracker.refColumn}</th>
                  <th className="py-3 px-4">{t.tracker.applicantColumn}</th>
                  <th className="py-3 px-4">{t.tracker.statusColumn}</th>
                  <th className="py-3 px-4 text-right">
                    {t.tracker.completenessColumn}
                  </th>
                  <th className="py-3 px-4">{t.tracker.updatedColumn}</th>
                  <th className="py-3 px-5 text-right">
                    {t.tracker.actionsColumn}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E1D8] text-sm">
                {filteredApps.map((app) => {
                  const ev = evaluateApplication(appToEvaluatable(app));
                  const isSelected = selectedApp?.id === app.id;
                  return (
                    <tr
                      key={app.id}
                      className={`transition-colors ${
                        isSelected ? 'bg-[#F4F2EC]/70' : 'hover:bg-[#FAF9F6]'
                      }`}
                    >
                      <td className="py-3.5 px-5 font-mono text-xs font-semibold tabular-nums text-[#0F2540] whitespace-nowrap">
                        {app.referenceNumber}
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-medium text-[#0F2540]">
                          {app.applicantName}
                        </p>
                        <p className="text-xs text-[#5B6F87]">
                          {app.district || '—'} · {t.tracker.simulatedTag}
                        </p>
                      </td>
                      <td className="py-3.5 px-4">
                        <StatusLabel status={app.status} />
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs font-semibold tabular-nums text-[#0F2540]">
                        {ev.completenessPercent}%
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs tabular-nums text-[#5B6F87] whitespace-nowrap">
                        {formatShortDate(app.updatedAt, language)}
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap space-x-3">
                        {app.status === 'Draft' && (
                          <button
                            type="button"
                            onClick={() => loadApplicationIntoWizard(app.id)}
                            className="text-xs font-medium text-[#0F766E] hover:underline"
                          >
                            {t.tracker.resumeDraftBtn}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedTrackerAppId(isSelected ? null : app.id)
                          }
                          className="text-xs font-medium text-[#1D4ED8] hover:underline"
                        >
                          {t.tracker.inspectBtn}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Selected Record Detailed Inspector */}
      {selectedApp && (
        <section
          aria-label={t.tracker.detailTitle}
          className="rounded-xl bg-white border border-[#E5E1D8] p-5 sm:p-6 space-y-6"
        >
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5E1D8]">
            <div>
              <p className="text-xs text-[#0F766E] font-medium">
                {t.tracker.simulatedTag} ·{' '}
                <span className="font-mono tabular-nums">
                  {selectedApp.referenceNumber}
                </span>
              </p>
              <h2 className="mt-1 text-xl font-semibold text-[#0F2540]">
                {selectedApp.applicantName}
              </h2>
              <div className="mt-2">
                <StatusLabel status={selectedApp.status} />
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedTrackerAppId(null)}
              aria-label={t.brand.close}
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#5B6F87] hover:bg-[#F4F2EC]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Demo Workflow Stage Indicator */}
          <div>
            <p className="text-xs font-semibold text-[#5B6F87] mb-3">
              {t.tracker.timelineHeading}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {WORKFLOW_STAGES.map((stage, idx) => {
                const isCurrent = selectedApp.status === stage;
                const currentIdx = WORKFLOW_STAGES.indexOf(selectedApp.status);
                const passed = idx < currentIdx;
                return (
                  <div
                    key={stage}
                    className={`p-3 rounded-lg border text-xs ${
                      isCurrent
                        ? 'bg-[#0F2540] border-[#0F2540] text-white font-semibold'
                        : passed
                        ? 'bg-[#FAF9F6] border-[#0F766E] text-[#0F2540]'
                        : 'bg-[#FAF9F6] border-[#E5E1D8] text-[#5B6F87]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono tabular-nums">0{idx + 1}</span>
                      {(passed || isCurrent) && (
                        <CheckCircle2
                          className={`w-3.5 h-3.5 ${
                            isCurrent ? 'text-[#5EEAD4]' : 'text-[#0F766E]'
                          }`}
                        />
                      )}
                    </div>
                    <p className="mt-1.5 leading-snug">{t.statuses[stage]}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <h3 className="text-sm font-semibold text-[#0F2540] mb-3">
                  {t.tracker.householdSummary}
                </h3>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-t border-[#E5E1D8] pt-4">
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
                      {selectedApp.purpose ? t.purposes[selectedApp.purpose] : '—'}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="pt-4 border-t border-[#E5E1D8]">
                <h3 className="text-sm font-semibold text-[#0F2540] mb-2">
                  {t.tracker.officerRemarksHeading}
                </h3>
                <p className="text-sm text-[#334E6F] bg-[#FAF9F6] border border-[#E5E1D8] rounded-lg p-3.5 leading-relaxed">
                  {selectedApp.officerNotes || t.tracker.noRemarks}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E5E1D8]">
                <h3 className="text-sm font-semibold text-[#0F2540] mb-2">
                  {t.tracker.documentsSummary}
                </h3>
                <ul className="divide-y divide-[#E5E1D8] text-xs">
                  {SAMPLE_DOCUMENT_CATEGORIES.map((cat) => {
                    const doc = selectedApp.documents[cat.id];
                    const ready = Boolean(doc?.uploaded);
                    return (
                      <li
                        key={cat.id}
                        className="py-2 flex items-center justify-between gap-2"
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

            <div className="lg:col-span-5">
              <EligibilityCheckerPanel
                evaluation={evaluateApplication(appToEvaluatable(selectedApp))}
                compact
              />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
