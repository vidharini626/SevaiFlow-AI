import React, { useMemo } from 'react';
import { BarChart3, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { ApplicationStatus, SampleEligibilityVerdict } from '../types';
import { appToEvaluatable, evaluateApplication } from '../utils/eligibility';

const STATUS_META: Array<{ status: ApplicationStatus; barColor: string }> = [
  { status: 'Draft', barColor: '#64748B' },
  { status: 'Submitted (Demo)', barColor: '#1D4ED8' },
  { status: 'Under Review (Demo)', barColor: '#0F766E' },
  { status: 'More Information Required (Demo)', barColor: '#D97706' },
];

const VERDICT_META: Array<{
  verdict: SampleEligibilityVerdict;
  barColor: string;
}> = [
  { verdict: 'meets_sample_rules', barColor: '#15803D' },
  { verdict: 'incomplete_info', barColor: '#D97706' },
  { verdict: 'review_needed_sample', barColor: '#1D4ED8' },
];

export function AnalyticsPage() {
  const { t, applications, resetAllDemoData } = useApp();

  const metrics = useMemo(() => {
    const total = applications.length;
    if (total === 0) {
      return {
        total: 0,
        avgCompleteness: 0,
        completeCases: 0,
        moreInfoCases: 0,
        byStatus: {} as Record<ApplicationStatus, number>,
        byVerdict: {} as Record<SampleEligibilityVerdict, number>,
        buckets: { complete: 0, partial: 0, early: 0 },
      };
    }

    const byStatus: Record<ApplicationStatus, number> = {
      Draft: 0,
      'Submitted (Demo)': 0,
      'Under Review (Demo)': 0,
      'More Information Required (Demo)': 0,
    };

    const byVerdict: Record<SampleEligibilityVerdict, number> = {
      meets_sample_rules: 0,
      incomplete_info: 0,
      review_needed_sample: 0,
    };

    let sumCompleteness = 0;
    let completeCases = 0;
    let partialCases = 0;
    let earlyCases = 0;

    for (const app of applications) {
      byStatus[app.status] = (byStatus[app.status] || 0) + 1;
      const ev = evaluateApplication(appToEvaluatable(app));
      sumCompleteness += ev.completenessPercent;
      byVerdict[ev.verdict] = (byVerdict[ev.verdict] || 0) + 1;

      if (ev.completenessPercent === 100) {
        completeCases++;
      } else if (ev.completenessPercent >= 60) {
        partialCases++;
      } else {
        earlyCases++;
      }
    }

    return {
      total,
      avgCompleteness: Math.round(sumCompleteness / total),
      completeCases,
      moreInfoCases: byStatus['More Information Required (Demo)'],
      byStatus,
      byVerdict,
      buckets: {
        complete: completeCases,
        partial: partialCases,
        early: earlyCases,
      },
    };
  }, [applications]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2540]">
          {t.analytics.title}
        </h1>
        <p className="mt-1.5 text-sm text-[#334E6F] max-w-2xl">
          {t.analytics.subtitle}
        </p>
      </div>

      <div className="rounded-xl bg-white border border-[#E5E1D8] px-4 py-3 flex items-start gap-2.5 text-xs text-[#334E6F]">
        <Info className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
        <p>
          {t.analytics.simulatedNote} {t.analytics.liveCalculationNote}
        </p>
      </div>

      {metrics.total === 0 ? (
        <div className="rounded-xl bg-white border border-[#E5E1D8] p-10 text-center">
          <BarChart3 className="w-8 h-8 text-[#94A3B8] mx-auto" />
          <p className="mt-3 text-sm text-[#5B6F87]">
            {t.analytics.emptyAnalytics}
          </p>
          <button
            type="button"
            onClick={resetAllDemoData}
            className="mt-4 px-4 py-2 rounded-lg bg-[#0F2540] text-white text-sm font-medium"
          >
            {t.profile.resetBtn}
          </button>
        </div>
      ) : (
        <>
          {/* Live KPI Cards */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl bg-white border border-[#E5E1D8] p-5">
              <p className="text-xs font-medium text-[#5B6F87]">
                {t.analytics.totalRecords}
              </p>
              <p className="mt-2 text-2xl sm:text-3xl font-mono font-semibold tabular-nums text-[#0F2540]">
                {metrics.total}
              </p>
            </div>
            <div className="rounded-xl bg-white border border-[#E5E1D8] p-5">
              <p className="text-xs font-medium text-[#5B6F87]">
                {t.analytics.avgCompleteness}
              </p>
              <p className="mt-2 text-2xl sm:text-3xl font-mono font-semibold tabular-nums text-[#0F766E]">
                {metrics.avgCompleteness}%
              </p>
            </div>
            <div className="rounded-xl bg-white border border-[#E5E1D8] p-5">
              <p className="text-xs font-medium text-[#5B6F87]">
                {t.analytics.readyForReview}
              </p>
              <p className="mt-2 text-2xl sm:text-3xl font-mono font-semibold tabular-nums text-[#15803D]">
                {metrics.completeCases}
              </p>
            </div>
            <div className="rounded-xl bg-white border border-[#E5E1D8] p-5">
              <p className="text-xs font-medium text-[#5B6F87]">
                {t.analytics.needsMoreInfo}
              </p>
              <p className="mt-2 text-2xl sm:text-3xl font-mono font-semibold tabular-nums text-[#B45309]">
                {metrics.moreInfoCases}
              </p>
            </div>
          </section>

          {/* Breakdown Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Status Breakdown */}
            <section className="rounded-xl bg-white border border-[#E5E1D8] p-6 space-y-5">
              <h2 className="text-base font-semibold text-[#0F2540]">
                {t.analytics.statusBreakdownTitle}
              </h2>
              <div className="space-y-4">
                {STATUS_META.map(({ status, barColor }) => {
                  const count = metrics.byStatus[status] || 0;
                  const pct = Math.round((count / metrics.total) * 100);
                  return (
                    <div key={status} className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-2 text-sm">
                        <span className="text-[#0F2540] font-medium">
                          {t.statuses[status]}
                        </span>
                        <span className="font-mono text-xs tabular-nums text-[#5B6F87]">
                          {count} {t.analytics.recordsUnit} ({pct}%)
                        </span>
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-[#EFECE4] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{ width: `${pct}%`, backgroundColor: barColor }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Completeness Distribution */}
            <section className="rounded-xl bg-white border border-[#E5E1D8] p-6 space-y-5">
              <h2 className="text-base font-semibold text-[#0F2540]">
                {t.analytics.completenessDistributionTitle}
              </h2>
              <div className="space-y-4">
                {[
                  {
                    label: t.analytics.bucketComplete,
                    count: metrics.buckets.complete,
                    color: '#0F766E',
                  },
                  {
                    label: t.analytics.bucketPartial,
                    count: metrics.buckets.partial,
                    color: '#1D4ED8',
                  },
                  {
                    label: t.analytics.bucketEarly,
                    count: metrics.buckets.early,
                    color: '#D97706',
                  },
                ].map((row) => {
                  const pct = Math.round((row.count / metrics.total) * 100);
                  return (
                    <div key={row.label} className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-2 text-sm">
                        <span className="text-[#0F2540] font-medium">
                          {row.label}
                        </span>
                        <span className="font-mono text-xs tabular-nums text-[#5B6F87]">
                          {row.count} {t.analytics.recordsUnit} ({pct}%)
                        </span>
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-[#EFECE4] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{ width: `${pct}%`, backgroundColor: row.color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Deterministic Sample Rule Breakdown */}
            <section className="lg:col-span-2 rounded-xl bg-white border border-[#E5E1D8] p-6 space-y-5">
              <h2 className="text-base font-semibold text-[#0F2540]">
                {t.analytics.sampleEligibilityBreakdownTitle}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {VERDICT_META.map(({ verdict, barColor }) => {
                  const count = metrics.byVerdict[verdict] || 0;
                  const pct = Math.round((count / metrics.total) * 100);
                  return (
                    <div
                      key={verdict}
                      className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E5E1D8] space-y-2"
                    >
                      <p className="text-xs font-medium text-[#334E6F]">
                        {t.checker.verdicts[verdict].label}
                      </p>
                      <p className="text-2xl font-mono font-semibold tabular-nums text-[#0F2540]">
                        {count}{' '}
                        <span className="text-xs font-normal text-[#5B6F87]">
                          ({pct}%)
                        </span>
                      </p>
                      <div className="w-full h-2 rounded-full bg-[#E5E1D8] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{ width: `${pct}%`, backgroundColor: barColor }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
