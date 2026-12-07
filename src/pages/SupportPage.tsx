import React from 'react';
import {
  Clock,
  MessageSquareText,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PROTOTYPE_DISCLAIMER } from '../data/knowledgeBase';

export function SupportPage() {
  const { t, language, setCurrentPage } = useApp();

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2540]">
          {t.support.title}
        </h1>
        <p className="mt-1.5 text-sm text-[#334E6F]">{t.support.subtitle}</p>
      </div>

      {/* Helpline Placeholder Card */}
      <section className="rounded-xl bg-white border border-[#E5E1D8] p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-[#0F2540]">
              {t.support.helplineCardTitle}
            </h2>
            <p className="mt-1 text-sm text-[#334E6F] max-w-xl">
              {t.support.helplineCardDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCurrentPage('assistant')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
          >
            <MessageSquareText className="w-4 h-4" />
            <span>{t.support.askAssistantCta}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E5E1D8]">
            <div className="flex items-center gap-2 text-xs font-medium text-[#5B6F87]">
              <Phone className="w-4 h-4 text-[#0F766E]" />
              <span>{t.brand.helplinePlaceholderLabel}</span>
            </div>
            <p className="mt-2 text-2xl font-mono font-semibold tabular-nums text-[#0F2540]">
              {t.brand.helplinePlaceholderValue}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#E5E1D8]">
            <div className="flex items-center gap-2 text-xs font-medium text-[#5B6F87]">
              <Clock className="w-4 h-4 text-[#1D4ED8]" />
              <span>{t.support.officeHoursTitle}</span>
            </div>
            <p className="mt-2 text-sm font-medium text-[#0F2540]">
              {t.support.officeHoursValue}
            </p>
          </div>
        </div>

        <div className="p-4 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] flex items-start gap-3 text-xs text-[#92400E] leading-relaxed">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-[#B45309]" />
          <div className="space-y-1">
            <p className="font-semibold">{t.brand.helplineNotEmergency}</p>
            <p>{t.brand.helplineReplaceHint}</p>
          </div>
        </div>
      </section>

      {/* Common Guidance Topics */}
      <section className="rounded-xl bg-white border border-[#E5E1D8] p-6">
        <h2 className="text-base font-semibold text-[#0F2540] mb-4">
          {t.support.guideTopicsTitle}
        </h2>
        <div className="divide-y divide-[#E5E1D8]">
          {t.support.guideTopics.map((topic, idx) => (
            <div key={idx} className="py-4 first:pt-0 last:pb-0">
              <h3 className="text-sm font-semibold text-[#0F2540]">
                0{idx + 1}. {topic.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#334E6F] leading-relaxed">
                {topic.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <p className="text-xs text-[#5B6F87] leading-relaxed">
        {PROTOTYPE_DISCLAIMER[language]}
      </p>
    </div>
  );
}
