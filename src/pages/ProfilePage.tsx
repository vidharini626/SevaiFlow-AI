import React, { useState } from 'react';
import { Globe, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { LanguageCode } from '../data/knowledgeBase';
import { CivicImage } from '../components/BrandMark';

const LANG_OPTIONS: Array<{ code: LanguageCode; label: string; native: string }> = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
];

export function ProfilePage() {
  const {
    t,
    language,
    setLanguage,
    profile,
    applications,
    resetAllDemoData,
  } = useApp();

  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2540]">
          {t.profile.title}
        </h1>
        <p className="mt-1.5 text-sm text-[#334E6F]">{t.profile.subtitle}</p>
      </div>

      {/* Simulated Identity Card */}
      <section className="rounded-xl bg-white border border-[#E5E1D8] p-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-5 border-b border-[#E5E1D8]">
          <CivicImage
            src={profile.avatarUrl}
            alt={profile.displayName}
            className="w-16 h-16 rounded-xl object-cover border border-[#E5E1D8] shrink-0"
          />
          <div>
            <p className="text-xs font-medium text-[#0F766E]">
              {t.profile.demoIdentityHeading}
            </p>
            <h2 className="text-xl font-semibold text-[#0F2540] mt-0.5">
              {profile.displayName}
            </h2>
            <p className="text-xs font-mono tabular-nums text-[#5B6F87] mt-0.5">
              {profile.demoAccountId}
            </p>
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-xs text-[#5B6F87]">{t.profile.displayNameLabel}</dt>
            <dd className="mt-1 font-medium text-[#0F2540]">
              {profile.displayName}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#5B6F87]">{t.profile.accountIdLabel}</dt>
            <dd className="mt-1 font-mono tabular-nums text-[#0F2540]">
              {profile.demoAccountId}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#5B6F87]">{t.profile.districtLabel}</dt>
            <dd className="mt-1 font-medium text-[#0F2540]">{profile.district}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#5B6F87]">{t.profile.contactLabel}</dt>
            <dd className="mt-1 font-mono text-xs text-[#0F2540]">
              {profile.contactPlaceholder}
            </dd>
          </div>
        </dl>
      </section>

      {/* Language Preference */}
      <section className="rounded-xl bg-white border border-[#E5E1D8] p-6">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-[#0F766E]" />
          <h2 className="text-base font-semibold text-[#0F2540]">
            {t.profile.languageSectionTitle}
          </h2>
        </div>
        <p className="mt-1 text-sm text-[#334E6F]">
          {t.profile.languageSectionDesc}
        </p>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {LANG_OPTIONS.map((opt) => {
            const active = language === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLanguage(opt.code)}
                aria-pressed={active}
                className={`p-3.5 rounded-lg border text-left transition-colors ${
                  active
                    ? 'bg-[#0F2540] border-[#0F2540] text-white'
                    : 'bg-[#FAF9F6] border-[#E5E1D8] text-[#0F2540] hover:bg-[#F4F2EC]'
                }`}
              >
                <p className="text-sm font-semibold">{opt.native}</p>
                <p
                  className={`text-xs mt-0.5 ${
                    active ? 'text-white/75' : 'text-[#5B6F87]'
                  }`}
                >
                  {opt.label}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Local Demo Data Controls */}
      <section className="rounded-xl bg-white border border-[#E5E1D8] p-6">
        <h2 className="text-base font-semibold text-[#0F2540]">
          {t.profile.dataControlTitle}
        </h2>
        <p className="mt-1 text-sm text-[#334E6F] leading-relaxed">
          {t.profile.dataControlDesc}
        </p>
        <p className="mt-3 text-xs text-[#5B6F87]">
          {t.profile.storedAppsCount}:{' '}
          <strong className="font-mono tabular-nums text-[#0F2540]">
            {applications.length}
          </strong>
        </p>

        <div className="mt-4">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#FECACA] bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#991B1B] text-sm font-medium transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t.profile.resetBtn}</span>
            </button>
          ) : (
            <div className="p-4 rounded-lg bg-[#FEF2F2] border border-[#FECACA] space-y-3">
              <p className="text-sm font-semibold text-[#991B1B]">
                {t.profileMenu.resetConfirmTitle}
              </p>
              <p className="text-xs text-[#7F1D1D]">
                {t.profileMenu.resetConfirmBody}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetAllDemoData();
                    setConfirmReset(false);
                  }}
                  className="px-4 py-2 rounded-lg bg-[#B91C1C] hover:bg-[#991B1B] text-white text-xs font-medium"
                >
                  {t.profileMenu.resetConfirmAction}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-4 py-2 rounded-lg bg-white border border-[#E5E1D8] text-[#334E6F] text-xs font-medium hover:bg-[#FAF9F6]"
                >
                  {t.profileMenu.cancel}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
