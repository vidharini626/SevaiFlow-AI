import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Globe,
  HelpCircle,
  Menu,
  Phone,
  RotateCcw,
  ShieldAlert,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PROTOTYPE_DISCLAIMER } from '../data/knowledgeBase';
import type { LanguageCode } from '../data/knowledgeBase';
import { BrandMark, CivicImage } from './BrandMark';

interface GlobalHeaderProps {
  onToggleMobileMenu?: () => void;
  mobileMenuOpen?: boolean;
  showLandingNav?: boolean;
}

const LANGUAGES: Array<{ code: LanguageCode; label: string; short: string }> = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'ta', label: 'தமிழ்', short: 'தமிழ்' },
  { code: 'hi', label: 'हिन्दी', short: 'हिन्दी' },
];

export function GlobalHeader({
  onToggleMobileMenu,
  mobileMenuOpen = false,
  showLandingNav = false,
}: GlobalHeaderProps) {
  const {
    language,
    setLanguage,
    t,
    profile,
    currentPage,
    setCurrentPage,
    resetAllDemoData,
  } = useApp();

  const [helplineOpen, setHelplineOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileMenuOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setProfileMenuOpen(false);
        setHelplineOpen(false);
        setResetConfirmOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E5E1D8]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Left Zone: Mobile Menu + Brand Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            {!showLandingNav && onToggleMobileMenu && (
              <button
                type="button"
                onClick={onToggleMobileMenu}
                aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
                aria-expanded={mobileMenuOpen}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#0F2540] hover:bg-[#F4F2EC] transition-colors"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => setCurrentPage(currentPage === 'landing' ? 'landing' : 'overview')}
              className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 rounded-lg focus-visible:outline-none"
            >
              <BrandMark className="w-8 h-8 shrink-0" />
              <span className="font-semibold text-[17px] tracking-tight text-[#0F2540] whitespace-nowrap">
                {t.brand.name}
              </span>
            </button>
          </div>

          {/* Center Zone: Landing section links (desktop only) */}
          {showLandingNav && (
            <nav
              aria-label="Primary landing navigation"
              className="hidden xl:flex items-center gap-7 text-sm font-medium text-[#334E6F]"
            >
              <a
                href="#services"
                className="hover:text-[#0F2540] transition-colors whitespace-nowrap shrink-0"
              >
                {t.landing.navServices}
              </a>
              <a
                href="#how-it-works"
                className="hover:text-[#0F2540] transition-colors whitespace-nowrap shrink-0"
              >
                {t.landing.navHowItWorks}
              </a>
              <a
                href="#trust"
                className="hover:text-[#0F2540] transition-colors whitespace-nowrap shrink-0"
              >
                {t.landing.navTrust}
              </a>
              <a
                href="#faq"
                className="hover:text-[#0F2540] transition-colors whitespace-nowrap shrink-0"
              >
                {t.landing.navFaq}
              </a>
            </nav>
          )}

          {/* Right Zone: Helpline Placeholder, Language Selector, Profile Menu */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Visible Helpline Trigger */}
            <button
              type="button"
              onClick={() => setHelplineOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 h-10 rounded-lg border border-[#E5E1D8] bg-[#FAF9F6] hover:bg-[#F4F2EC] text-[#0F2540] text-xs font-medium transition-colors whitespace-nowrap shrink-0"
              title={t.brand.helplineTitle}
            >
              <Phone className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
              <span className="hidden md:inline">{t.brand.helplineButton}</span>
              <span className="md:hidden">Demo Help</span>
            </button>

            {/* Visible Language Selector (English, தமிழ், हिन्दी) */}
            <div
              role="group"
              aria-label={t.profileMenu.languagePreference}
              className="inline-flex items-center p-0.5 rounded-lg bg-[#F4F2EC] border border-[#E5E1D8] shrink-0"
            >
              <Globe
                className="w-3.5 h-3.5 text-[#5B6F87] ml-2 mr-1 hidden sm:block shrink-0"
                aria-hidden="true"
              />
              {LANGUAGES.map((item) => {
                const active = language === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLanguage(item.code)}
                    aria-pressed={active}
                    className={`px-2 sm:px-2.5 h-8 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-[#0F2540] shadow-xs'
                        : 'text-[#5B6F87] hover:text-[#0F2540]'
                    }`}
                  >
                    <span className="hidden sm:inline">{item.label}</span>
                    <span className="sm:hidden">{item.short}</span>
                  </button>
                );
              })}
            </div>

            {/* Profile Dropdown Trigger */}
            <div ref={profileRef} className="relative shrink-0">
              <button
                type="button"
                onClick={() => setProfileMenuOpen((v) => !v)}
                aria-expanded={profileMenuOpen}
                aria-haspopup="menu"
                aria-label={t.profileMenu.demoCitizen}
                className="inline-flex items-center gap-2 pl-1.5 pr-2.5 h-10 rounded-lg border border-[#E5E1D8] bg-white hover:bg-[#FAF9F6] transition-colors shrink-0"
              >
                <CivicImage
                  src={profile.avatarUrl}
                  alt={profile.displayName}
                  className="w-7 h-7 rounded-md object-cover"
                />
                <ChevronDown className="w-3.5 h-3.5 text-[#5B6F87]" />
              </button>

              {profileMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-72 rounded-xl bg-white border border-[#E5E1D8] shadow-lg py-2 z-50"
                >
                  <div className="px-4 py-3 border-b border-[#E5E1D8]">
                    <p className="text-sm font-semibold text-[#0F2540] truncate">
                      {profile.displayName}
                    </p>
                    <p className="text-xs text-[#5B6F87] mt-0.5">
                      {t.profileMenu.demoCitizen} ·{' '}
                      <span className="font-mono tabular-nums">
                        {profile.demoAccountId}
                      </span>
                    </p>
                  </div>

                  <div className="px-4 py-3 border-b border-[#E5E1D8]">
                    <p className="text-xs font-medium text-[#5B6F87] mb-2">
                      {t.profileMenu.languagePreference}
                    </p>
                    <div className="grid grid-cols-3 gap-1 p-1 bg-[#F4F2EC] rounded-lg">
                      {LANGUAGES.map((item) => (
                        <button
                          key={item.code}
                          type="button"
                          onClick={() => setLanguage(item.code)}
                          className={`py-1.5 text-xs font-medium rounded-md transition-colors ${
                            language === item.code
                              ? 'bg-white text-[#0F2540] shadow-xs'
                              : 'text-[#5B6F87] hover:text-[#0F2540]'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="py-1">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setProfileMenuOpen(false);
                        setCurrentPage('profile');
                      }}
                      className="w-full px-4 py-2.5 text-left text-sm text-[#0F2540] hover:bg-[#FAF9F6] flex items-center gap-2.5 transition-colors"
                    >
                      <User className="w-4 h-4 text-[#5B6F87]" />
                      <span>{t.profileMenu.viewProfile}</span>
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setProfileMenuOpen(false);
                        setCurrentPage('support');
                      }}
                      className="w-full px-4 py-2.5 text-left text-sm text-[#0F2540] hover:bg-[#FAF9F6] flex items-center gap-2.5 transition-colors"
                    >
                      <HelpCircle className="w-4 h-4 text-[#5B6F87]" />
                      <span>{t.nav.support}</span>
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setProfileMenuOpen(false);
                        setResetConfirmOpen(true);
                      }}
                      className="w-full px-4 py-2.5 text-left text-sm text-[#991B1B] hover:bg-[#FEF2F2] flex items-center gap-2.5 transition-colors"
                    >
                      <RotateCcw className="w-4 h-4 text-[#B91C1C]" />
                      <span>{t.profileMenu.resetDemo}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Non-sticky calm Prototype Transparency Strip (keeps mobile sticky height minimal) */}
      <div className="bg-[#F4F2EC] border-b border-[#E5E1D8]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-2 flex items-start sm:items-center gap-2 text-xs text-[#334E6F]">
          <ShieldAlert className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5 sm:mt-0" />
          <p className="leading-relaxed">{PROTOTYPE_DISCLAIMER[language]}</p>
        </div>
      </div>

      {/* Helpline Placeholder Modal */}
      {helplineOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0F2540]/40 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="helpline-modal-title"
          onClick={() => setHelplineOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-white border border-[#E5E1D8] shadow-xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="helpline-modal-title"
                  className="text-lg font-semibold text-[#0F2540]"
                >
                  {t.brand.helplineTitle}
                </h2>
                <p className="text-sm text-[#5B6F87] mt-1">
                  {t.brand.helplineSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setHelplineOpen(false)}
                aria-label={t.brand.close}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#5B6F87] hover:bg-[#F4F2EC] hover:text-[#0F2540]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 p-4 rounded-lg bg-[#FAF9F6] border border-[#E5E1D8]">
              <p className="text-xs font-medium text-[#5B6F87]">
                {t.brand.helplinePlaceholderLabel}
              </p>
              <p className="mt-1.5 text-2xl font-mono font-semibold tabular-nums text-[#0F2540] tracking-tight">
                {t.brand.helplinePlaceholderValue}
              </p>
            </div>

            <div className="mt-4 space-y-2.5 text-sm text-[#334E6F] leading-relaxed">
              <p className="font-medium text-[#92400E] bg-[#FFFBEB] border border-[#FDE68A] rounded-lg p-3 text-xs">
                {t.brand.helplineNotEmergency}
              </p>
              <p className="text-xs text-[#5B6F87]">{t.brand.helplineReplaceHint}</p>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setHelplineOpen(false);
                  setCurrentPage('support');
                }}
                className="px-4 py-2 text-sm font-medium text-[#0F2540] bg-[#F4F2EC] hover:bg-[#E5E1D8] rounded-lg transition-colors whitespace-nowrap"
              >
                {t.brand.openHelpSupport}
              </button>
              <button
                type="button"
                onClick={() => setHelplineOpen(false)}
                className="px-4 py-2 text-sm font-medium text-white bg-[#0F2540] hover:bg-[#1B365D] rounded-lg transition-colors whitespace-nowrap"
              >
                {t.brand.close}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reset Demo Confirmation Modal */}
      {resetConfirmOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0F2540]/40 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-modal-title"
          onClick={() => setResetConfirmOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-white border border-[#E5E1D8] shadow-xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h2
              id="reset-modal-title"
              className="text-lg font-semibold text-[#0F2540]"
            >
              {t.profileMenu.resetConfirmTitle}
            </h2>
            <p className="mt-2 text-sm text-[#334E6F] leading-relaxed">
              {t.profileMenu.resetConfirmBody}
            </p>
            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setResetConfirmOpen(false)}
                className="px-4 py-2 text-sm font-medium text-[#334E6F] hover:bg-[#F4F2EC] rounded-lg transition-colors whitespace-nowrap"
              >
                {t.profileMenu.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  resetAllDemoData();
                  setResetConfirmOpen(false);
                  setCurrentPage('landing');
                }}
                className="px-4 py-2 text-sm font-medium text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-lg transition-colors whitespace-nowrap"
              >
                {t.profileMenu.resetConfirmAction}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
