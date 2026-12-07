import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  MessageSquareText,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  PROTOTYPE_DISCLAIMER,
  SAMPLE_SERVICES,
} from '../data/knowledgeBase';
import { BrandMark, CivicImage } from '../components/BrandMark';

export function LandingPage() {
  const { t, language, setCurrentPage, setPrefillAssistantPrompt } = useApp();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const handleAskAboutService = (serviceTitle: string) => {
    setPrefillAssistantPrompt(
      language === 'ta'
        ? `${serviceTitle} சேவைக்கான மாதிரி படிகள் மற்றும் ஆவண வகைகளை விளக்கவும்.`
        : language === 'hi'
        ? `${serviceTitle} के लिए नमूना चरण और दस्तावेज़ श्रेणियाँ समझाएँ।`
        : `Please explain the sample steps and document categories for ${serviceTitle}.`
    );
    setCurrentPage('assistant');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0F2540]">
      <main className="flex-1">
        {/* Hero Section — Balanced 2-column editorial split */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-10 pb-14 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium text-[#0F766E] tracking-normal mb-4">
                {t.landing.heroKicker}
              </p>
              <h1
                className="font-bold tracking-tight text-[#0F2540] leading-[1.12]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                {t.landing.heroHeadline}
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#334E6F] leading-relaxed max-w-xl">
                {t.landing.heroSubcopy}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setCurrentPage('overview')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0F2540] hover:bg-[#1B365D] text-white text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <span>{t.landing.getStarted}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentPage('assistant')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white hover:bg-[#F4F2EC] text-[#0F2540] border border-[#D0C9BC] text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <MessageSquareText className="w-4 h-4 text-[#0F766E]" />
                  <span>{t.landing.tryAssistant}</span>
                </button>
              </div>

              <div className="mt-6 flex items-center gap-4 text-xs text-[#5B6F87]">
                <button
                  type="button"
                  onClick={() => setCurrentPage('officer')}
                  className="underline underline-offset-4 hover:text-[#0F2540] transition-colors"
                >
                  {t.landing.exploreOfficer}
                </button>
                <span aria-hidden="true">·</span>
                <span>{t.brand.prototypeShort}</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-[#E5E1D8] bg-[#EFECE4]">
                <CivicImage
                  src="/src/assets/images/hero_civic_service_1796653105425.jpg"
                  alt="Modern sunlit civic public service center courtyard"
                  fallbackTitle={t.brand.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Service Cards — Asymmetric Bento Grid */}
        <section
          id="services"
          className="border-t border-[#E5E1D8] bg-white py-14 lg:py-20"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2540]">
                {t.landing.servicesHeading}
              </h2>
              <p className="mt-3 text-base text-[#334E6F] leading-relaxed">
                {t.landing.servicesSub}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
              {SAMPLE_SERVICES.map((service, idx) => {
                const isFeatured = idx === 0;
                return (
                  <article
                    key={service.id}
                    className={`rounded-xl border border-[#E5E1D8] p-6 flex flex-col justify-between ${
                      isFeatured
                        ? 'lg:col-span-2 bg-[#FAF9F6]'
                        : 'bg-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#5B6F87]">
                        <span className="font-mono tabular-nums">
                          {service.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{service.sampleProcessingWindow[language]}</span>
                      </div>

                      <h3 className="mt-2.5 text-xl font-semibold text-[#0F2540]">
                        {service.title[language]}
                      </h3>

                      <p className="mt-2 text-sm text-[#334E6F] leading-relaxed">
                        {service.summary[language]}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-[#E5E1D8] pt-4 text-sm text-[#334E6F]">
                        {service.sampleSteps[language]
                          .slice(0, isFeatured ? 4 : 3)
                          .map((step, sIdx) => (
                            <li key={sIdx} className="flex items-start gap-2.5">
                              <span className="font-mono text-xs text-[#0F766E] font-medium mt-0.5 tabular-nums">
                                0{sIdx + 1}.
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E5E1D8] flex flex-wrap items-center gap-3">
                      {service.wizardAvailable ? (
                        <button
                          type="button"
                          onClick={() => setCurrentPage('apply')}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-medium transition-colors whitespace-nowrap"
                        >
                          <span>{t.landing.startDemoWizard}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <span className="text-xs font-medium text-[#5B6F87]">
                          {t.landing.sampleGuideOnly}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          handleAskAboutService(service.title[language])
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium text-[#0F2540] hover:bg-[#EFECE4] transition-colors whitespace-nowrap"
                      >
                        <MessageSquareText className="w-4 h-4 text-[#0F766E]" />
                        <span>{t.landing.askAboutService}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works — Editorial Numbering + Documentary Photography */}
        <section
          id="how-it-works"
          className="border-t border-[#E5E1D8] bg-[#FAF9F6] py-14 lg:py-20"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2540]">
                  {t.landing.howHeading}
                </h2>
                <p className="mt-3 text-base text-[#334E6F] leading-relaxed">
                  {t.landing.howSub}
                </p>

                <div className="mt-8 rounded-xl overflow-hidden border border-[#E5E1D8] aspect-[4/3] bg-[#EFECE4]">
                  <CivicImage
                    src="/src/assets/images/citizen_assistance_desk_1796653074182.jpg"
                    alt="Public service consultation desk with clear document guidance"
                    fallbackTitle={t.landing.howHeading}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 divide-y divide-[#E5E1D8] border-t border-b border-[#E5E1D8]">
                {t.landing.howSteps.map((step) => (
                  <div
                    key={step.number}
                    className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6"
                  >
                    <div className="sm:col-span-2 font-mono text-sm font-semibold text-[#0F766E] tabular-nums">
                      {step.number}
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="text-lg font-semibold text-[#0F2540]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#334E6F] leading-relaxed">
                        {step.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Trust & Transparency Section */}
        <section
          id="trust"
          className="border-t border-[#E5E1D8] bg-white py-14 lg:py-20"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2540]">
                {t.landing.trustHeading}
              </h2>
              <p className="mt-3 text-base text-[#334E6F] leading-relaxed">
                {t.landing.trustSub}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {t.landing.trustPoints.map((point, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-xl bg-[#FAF9F6] border border-[#E5E1D8]"
                >
                  <div className="flex items-center gap-2 text-[#0F766E] mb-2">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <h3 className="text-base font-semibold text-[#0F2540]">
                      {point.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#334E6F] leading-relaxed">
                    {point.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 p-5 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] text-sm text-[#92400E] leading-relaxed">
              <strong className="font-semibold">
                {t.landing.footerDisclaimerHeading}:{' '}
              </strong>
              {PROTOTYPE_DISCLAIMER[language]}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section
          id="faq"
          className="border-t border-[#E5E1D8] bg-[#FAF9F6] py-14 lg:py-20"
        >
          <div className="max-w-[900px] mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2540]">
              {t.landing.faqHeading}
            </h2>
            <p className="mt-2 text-base text-[#334E6F]">{t.landing.faqSub}</p>

            <div className="mt-8 divide-y divide-[#E5E1D8] border-t border-b border-[#E5E1D8] bg-white rounded-xl border px-5 sm:px-6">
              {t.landing.faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={idx} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left py-1"
                    >
                      <span className="text-base font-medium text-[#0F2540]">
                        {faq.q}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#5B6F87] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#5B6F87] shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-sm text-[#334E6F] leading-relaxed pr-6">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 p-6 rounded-xl bg-[#0F2540] text-white">
              <div>
                <h3 className="text-lg font-semibold">
                  {t.brand.name} — {t.brand.tagline}
                </h3>
                <p className="text-sm text-white/80 mt-1">
                  {t.landing.footerBuiltFor}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCurrentPage('overview')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-[#0F2540] hover:bg-[#F4F2EC] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>{t.landing.getStarted}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Civic Footer */}
      <footer className="border-t border-[#E5E1D8] bg-white py-10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <BrandMark className="w-7 h-7" />
              <span className="font-semibold text-base text-[#0F2540]">
                {t.brand.name}
              </span>
            </div>
            <p className="mt-2 text-sm text-[#334E6F]">{t.brand.tagline}</p>
            <p className="mt-3 text-xs text-[#5B6F87] leading-relaxed">
              {PROTOTYPE_DISCLAIMER[language]}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-[#0F2540] mb-3">
              {t.landing.footerLinks}
            </p>
            <ul className="space-y-2 text-sm text-[#334E6F]">
              <li>
                <button
                  type="button"
                  onClick={() => setCurrentPage('overview')}
                  className="hover:text-[#0F2540] transition-colors"
                >
                  {t.nav.overview}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setCurrentPage('assistant')}
                  className="hover:text-[#0F2540] transition-colors"
                >
                  {t.nav.assistant}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setCurrentPage('apply')}
                  className="hover:text-[#0F2540] transition-colors"
                >
                  {t.nav.apply}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setCurrentPage('officer')}
                  className="hover:text-[#0F2540] transition-colors"
                >
                  {t.nav.officer}
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-[#0F2540] mb-3">
              {t.brand.helplinePlaceholderLabel}
            </p>
            <div className="flex items-center gap-2 text-sm font-mono tabular-nums font-medium text-[#0F2540]">
              <Phone className="w-4 h-4 text-[#0F766E]" />
              <span>{t.brand.helplinePlaceholderValue}</span>
            </div>
            <p className="mt-2 text-xs text-[#5B6F87] leading-relaxed">
              {t.brand.helplineNotEmergency}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
