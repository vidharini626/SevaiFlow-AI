import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  CircleDashed,
  Info,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SAMPLE_DOCUMENT_CATEGORIES } from '../data/knowledgeBase';
import type { DeterministicEvaluation } from '../types';

interface EligibilityCheckerPanelProps {
  evaluation: DeterministicEvaluation;
  compact?: boolean;
}

export function EligibilityCheckerPanel({
  evaluation,
  compact = false,
}: EligibilityCheckerPanelProps) {
  const { t, language } = useApp();

  const docNameById = (id: string) =>
    SAMPLE_DOCUMENT_CATEGORIES.find((d) => d.id === id)?.title[language] ?? id;

  const verdictInfo = t.checker.verdicts[evaluation.verdict];

  const verdictColors: Record<
    DeterministicEvaluation['verdict'],
    { bg: string; border: string; icon: React.ReactNode; heading: string }
  > = {
    incomplete_info: {
      bg: 'bg-[#FFFBEB]',
      border: 'border-[#FDE68A]',
      icon: <AlertCircle className="w-5 h-5 text-[#B45309] shrink-0" />,
      heading: 'text-[#92400E]',
    },
    meets_sample_rules: {
      bg: 'bg-[#F0FDF4]',
      border: 'border-[#BBF7D0]',
      icon: <ShieldCheck className="w-5 h-5 text-[#15803D] shrink-0" />,
      heading: 'text-[#166534]',
    },
    review_needed_sample: {
      bg: 'bg-[#EFF6FF]',
      border: 'border-[#BFDBFE]',
      icon: <Info className="w-5 h-5 text-[#1D4ED8] shrink-0" />,
      heading: 'text-[#1E40AF]',
    },
  };

  const vStyle = verdictColors[evaluation.verdict];

  return (
    <section
      aria-label={t.checker.sectionTitle}
      className="rounded-xl bg-white border border-[#E5E1D8] p-5 sm:p-6 space-y-6"
    >
      <div>
        <h3 className="text-base font-semibold text-[#0F2540]">
          {t.checker.sectionTitle}
        </h3>
        <p className="mt-1 text-xs text-[#5B6F87] leading-relaxed">
          {t.checker.simulatedDisclaimer}
        </p>
      </div>

      {/* Part 1: Information Completeness (explicitly separated from Eligibility) */}
      <div className="space-y-3 pt-4 border-t border-[#E5E1D8]">
        <div className="flex items-baseline justify-between gap-2">
          <h4 className="text-sm font-semibold text-[#0F2540]">
            1. {t.checker.completenessHeading}
          </h4>
          <span className="font-mono text-sm font-semibold tabular-nums text-[#0F2540]">
            {evaluation.completenessPercent}% ({evaluation.completedCount}/
            {evaluation.totalChecks})
          </span>
        </div>

        <div
          className="w-full h-2 rounded-full bg-[#EFECE4] overflow-hidden"
          role="progressbar"
          aria-valuenow={evaluation.completenessPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full transition-all duration-200 bg-[#0F766E]"
            style={{ width: `${evaluation.completenessPercent}%` }}
          />
        </div>

        <p className="text-xs text-[#5B6F87]">{t.checker.completenessNote}</p>

        <div className="pt-1">
          <p className="text-xs font-semibold text-[#334E6F] mb-2">
            {t.checker.missingInfoHeading}
          </p>
          {evaluation.isComplete ? (
            <div className="flex items-center gap-2 text-xs font-medium text-[#15803D]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{t.checker.allInfoComplete}</span>
            </div>
          ) : (
            <ul className="space-y-1.5 text-xs text-[#92400E]">
              {evaluation.missingFieldKeys.map((fieldKey) => (
                <li key={fieldKey} className="flex items-start gap-2">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#D97706]" />
                  <span>{t.checker.fieldLabels[fieldKey] ?? fieldKey}</span>
                </li>
              ))}
              {evaluation.missingDocIds.map((docId) => (
                <li key={docId} className="flex items-start gap-2">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#D97706]" />
                  <span>{docNameById(docId)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Part 2: Fictional Sample Rule Evaluation */}
      <div className="space-y-3 pt-4 border-t border-[#E5E1D8]">
        <div>
          <h4 className="text-sm font-semibold text-[#0F2540]">
            2. {t.checker.sampleRulesHeading}
          </h4>
          {!compact && (
            <p className="text-xs text-[#5B6F87] mt-0.5">
              {t.checker.sampleRulesSub}
            </p>
          )}
        </div>

        <ul className="space-y-2.5 text-xs">
          {/* Residency Rule */}
          <li className="flex items-start gap-2.5">
            {evaluation.residencyRulePassed === true ? (
              <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
            ) : evaluation.residencyRulePassed === false ? (
              <AlertCircle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
            ) : (
              <CircleDashed className="w-4 h-4 text-[#94A3B8] shrink-0 mt-0.5" />
            )}
            <div>
              <p className="font-medium text-[#0F2540]">
                {t.checker.ruleResidency}
              </p>
              <p className="text-[#5B6F87] mt-0.5">
                {evaluation.residencyRulePassed === true
                  ? t.checker.ruleResidencyPass
                  : evaluation.residencyRulePassed === false
                  ? t.checker.ruleResidencyFail
                  : t.checker.ruleResidencyPending}
              </p>
            </div>
          </li>

          {/* Income Bracket Rule */}
          <li className="flex items-start gap-2.5">
            {evaluation.incomeBracket === 'priority_sample' ||
            evaluation.incomeBracket === 'standard_sample' ? (
              <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
            ) : evaluation.incomeBracket === 'above_sample_ceiling' ? (
              <AlertCircle className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
            ) : (
              <CircleDashed className="w-4 h-4 text-[#94A3B8] shrink-0 mt-0.5" />
            )}
            <div>
              <p className="font-medium text-[#0F2540]">
                {t.checker.ruleIncome}
              </p>
              <p className="text-[#5B6F87] mt-0.5">
                {t.checker.incomeBrackets[evaluation.incomeBracket]}
              </p>
            </div>
          </li>

          {/* Household Count Rule */}
          <li className="flex items-start gap-2.5">
            {evaluation.householdRulePassed === true ? (
              <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
            ) : evaluation.householdRulePassed === false ? (
              <AlertCircle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
            ) : (
              <CircleDashed className="w-4 h-4 text-[#94A3B8] shrink-0 mt-0.5" />
            )}
            <div>
              <p className="font-medium text-[#0F2540]">
                {t.checker.ruleHousehold}
              </p>
              <p className="text-[#5B6F87] mt-0.5">
                {evaluation.householdRulePassed === true
                  ? t.checker.ruleHouseholdPass
                  : evaluation.householdRulePassed === false
                  ? t.checker.ruleHouseholdFail
                  : t.checker.ruleHouseholdPending}
              </p>
            </div>
          </li>
        </ul>

        {/* Separate Verdict Summary Box */}
        <div className={`p-3.5 rounded-lg border ${vStyle.bg} ${vStyle.border}`}>
          <div className="flex items-start gap-2.5">
            {vStyle.icon}
            <div>
              <p className={`text-xs font-semibold ${vStyle.heading}`}>
                {verdictInfo.label}
              </p>
              <p className="text-xs text-[#334E6F] mt-1 leading-relaxed">
                {verdictInfo.detail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
