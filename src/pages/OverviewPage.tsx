import React from 'react';
import {
  ArrowRight,
  Bell,
  Briefcase,
  CheckCheck,
  CheckSquare,
  FilePlus2,
  FolderKanban,
  HelpCircle,
  MessageSquareText,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { appToEvaluatable, evaluateApplication } from '../utils/eligibility';
import { StatusLabel, formatShortDate } from '../components/BrandMark';

export function OverviewPage() {
  const {
    t,
    language,
    profile,
    applications,
    notifications,
    markAllNotificationsRead,
    setCurrentPage,
    setSelectedTrackerAppId,
    loadApplicationIntoWizard,
  } = useApp();

  const totalCount = applications.length;
  const inProgressCount = applications.filter(
    (a) => a.status === 'Submitted (Demo)' || a.status === 'Under Review (Demo)'
  ).length;
  const actionNeededCount = applications.filter(
    (a) => a.status === 'More Information Required (Demo)'
  ).length;
  const avgCompleteness =
    totalCount === 0
      ? 0
      : Math.round(
          applications.reduce(
            (sum, app) => sum + evaluateApplication(appToEvaluatable(app)).completenessPercent,
            0
          ) / totalCount
        );

  const unreadCount = notifications.filter((n) => !n.read).length;

  const recentApps = [...applications]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 4);

  const renderNotifText = (n: (typeof notifications)[number]) => {
    if (n.type === 'info_needed') {
      return `${t.dashboard.notifInfoNeeded} ${n.referenceNumber ?? ''}`;
    }
    if (n.type === 'status_updated') {
      return `${t.dashboard.notifStatusUpdated} ${n.referenceNumber ?? ''} (${
        n.status ? t.statuses[n.status] : ''
      })`;
    }
    if (n.type === 'submitted') {
      return `${t.dashboard.notifSubmitted} ${n.referenceNumber ?? ''}`;
    }
    return t.dashboard.notifWelcome;
  };

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2540]">
            {t.dashboard.welcomePrefix}, {profile.displayName}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[#334E6F] max-w-2xl">
            {t.dashboard.welcomeSub}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setCurrentPage('apply')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F2540] hover:bg-[#1B365D] text-white text-sm font-medium transition-colors whitespace-nowrap"
          >
            <FilePlus2 className="w-4 h-4" />
            <span>{t.dashboard.startNewApplication}</span>
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage('assistant')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-[#F4F2EC] text-[#0F2540] border border-[#D0C9BC] text-sm font-medium transition-colors whitespace-nowrap"
          >
            <MessageSquareText className="w-4 h-4 text-[#0F766E]" />
            <span>{t.dashboard.askAiAssistant}</span>
          </button>
        </div>
      </div>

      {/* KPI Strip — Clean Single-Elevation Grid with Tabular Figures */}
      <section
        aria-label="Demo application statistics"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div className="rounded-xl bg-white border border-[#E5E1D8] p-5">
          <p className="text-xs font-medium text-[#5B6F87]">
            {t.dashboard.statTotal}
          </p>
          <p className="mt-2 text-2xl sm:text-3xl font-mono font-semibold tabular-nums text-[#0F2540]">
            {totalCount}
          </p>
        </div>
        <div className="rounded-xl bg-white border border-[#E5E1D8] p-5">
          <p className="text-xs font-medium text-[#5B6F87]">
            {t.dashboard.statInProgress}
          </p>
          <p className="mt-2 text-2xl sm:text-3xl font-mono font-semibold tabular-nums text-[#1D4ED8]">
            {inProgressCount}
          </p>
        </div>
        <div className="rounded-xl bg-white border border-[#E5E1D8] p-5">
          <p className="text-xs font-medium text-[#5B6F87]">
            {t.dashboard.statActionNeeded}
          </p>
          <p className="mt-2 text-2xl sm:text-3xl font-mono font-semibold tabular-nums text-[#B45309]">
            {actionNeededCount}
          </p>
        </div>
        <div className="rounded-xl bg-white border border-[#E5E1D8] p-5">
          <p className="text-xs font-medium text-[#5B6F87]">
            {t.dashboard.statAvgCompleteness}
          </p>
          <p className="mt-2 text-2xl sm:text-3xl font-mono font-semibold tabular-nums text-[#0F766E]">
            {avgCompleteness}%
          </p>
        </div>
      </section>

      {/* Main Content Split: Recent Applications + Notifications/Guidance */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-8 space-y-6">
          {/* Recent Demo Applications */}
          <section className="rounded-xl bg-white border border-[#E5E1D8] overflow-hidden">
            <div className="px-5 sm:px-6 py-4 border-b border-[#E5E1D8] flex items-center justify-between gap-4">
              <h2 className="text-base font-semibold text-[#0F2540]">
                {t.dashboard.recentTitle}
              </h2>
              <button
                type="button"
                onClick={() => setCurrentPage('applications')}
                className="text-xs font-medium text-[#1D4ED8] hover:text-[#1E40AF] inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>{t.dashboard.viewAll}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {recentApps.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-sm text-[#5B6F87]">{t.dashboard.emptyRecent}</p>
                <button
                  type="button"
                  onClick={() => setCurrentPage('apply')}
                  className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F2540] text-white text-sm font-medium hover:bg-[#1B365D]"
                >
                  {t.dashboard.startNewApplication}
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E5E1D8] text-xs font-medium text-[#5B6F87] bg-[#FAF9F6]">
                      <th className="py-3 px-5">{t.tracker.refColumn}</th>
                      <th className="py-3 px-4">{t.tracker.applicantColumn}</th>
                      <th className="py-3 px-4">{t.tracker.statusColumn}</th>
                      <th className="py-3 px-4 text-right">
                        {t.tracker.completenessColumn}
                      </th>
                      <th className="py-3 px-5 text-right">
                        {t.tracker.actionsColumn}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E1D8] text-sm">
                    {recentApps.map((app) => {
                      const ev = evaluateApplication(appToEvaluatable(app));
                      return (
                        <tr
                          key={app.id}
                          className="hover:bg-[#FAF9F6] transition-colors"
                        >
                          <td className="py-3.5 px-5 font-mono text-xs font-medium text-[#0F2540] tabular-nums whitespace-nowrap">
                            {app.referenceNumber}
                          </td>
                          <td className="py-3.5 px-4">
                            <p className="font-medium text-[#0F2540]">
                              {app.applicantName}
                            </p>
                            <p className="text-xs text-[#5B6F87]">
                              {app.district || '—'} ·{' '}
                              {formatShortDate(app.updatedAt, language)}
                            </p>
                          </td>
                          <td className="py-3.5 px-4">
                            <StatusLabel status={app.status} />
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono text-xs font-semibold tabular-nums text-[#0F2540]">
                            {ev.completenessPercent}%
                          </td>
                          <td className="py-3.5 px-5 text-right whitespace-nowrap">
                            {app.status === 'Draft' ? (
                              <button
                                type="button"
                                onClick={() => loadApplicationIntoWizard(app.id)}
                                className="text-xs font-medium text-[#0F766E] hover:underline"
                              >
                                {t.tracker.resumeDraftBtn}
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedTrackerAppId(app.id);
                                  setCurrentPage('applications');
                                }}
                                className="text-xs font-medium text-[#1D4ED8] hover:underline"
                              >
                                {t.tracker.inspectBtn}
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Quick Actions Grid */}
          <section>
            <h2 className="text-base font-semibold text-[#0F2540] mb-3">
              {t.dashboard.quickActionsTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setCurrentPage('apply')}
                className="text-left p-5 rounded-xl bg-white border border-[#E5E1D8] hover:border-[#1D4ED8] transition-colors group"
              >
                <FilePlus2 className="w-5 h-5 text-[#1D4ED8]" />
                <h3 className="mt-3 text-sm font-semibold text-[#0F2540] group-hover:text-[#1D4ED8]">
                  {t.dashboard.quickApplyTitle}
                </h3>
                <p className="mt-1 text-xs text-[#5B6F87] leading-relaxed">
                  {t.dashboard.quickApplyDesc}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setCurrentPage('assistant')}
                className="text-left p-5 rounded-xl bg-white border border-[#E5E1D8] hover:border-[#0F766E] transition-colors group"
              >
                <MessageSquareText className="w-5 h-5 text-[#0F766E]" />
                <h3 className="mt-3 text-sm font-semibold text-[#0F2540] group-hover:text-[#0F766E]">
                  {t.dashboard.quickAssistantTitle}
                </h3>
                <p className="mt-1 text-xs text-[#5B6F87] leading-relaxed">
                  {t.dashboard.quickAssistantDesc}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setCurrentPage('documents')}
                className="text-left p-5 rounded-xl bg-white border border-[#E5E1D8] hover:border-[#0F2540] transition-colors group"
              >
                <CheckSquare className="w-5 h-5 text-[#0F2540]" />
                <h3 className="mt-3 text-sm font-semibold text-[#0F2540]">
                  {t.dashboard.quickDocsTitle}
                </h3>
                <p className="mt-1 text-xs text-[#5B6F87] leading-relaxed">
                  {t.dashboard.quickDocsDesc}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setCurrentPage('officer')}
                className="text-left p-5 rounded-xl bg-white border border-[#E5E1D8] hover:border-[#0F2540] transition-colors group"
              >
                <Briefcase className="w-5 h-5 text-[#334E6F]" />
                <h3 className="mt-3 text-sm font-semibold text-[#0F2540]">
                  {t.dashboard.quickOfficerTitle}
                </h3>
                <p className="mt-1 text-xs text-[#5B6F87] leading-relaxed">
                  {t.dashboard.quickOfficerDesc}
                </p>
              </button>
            </div>
          </section>
        </div>

        {/* Right Rail: Notifications, Service Guidance & Helpful Links */}
        <div className="xl:col-span-4 space-y-6">
          <section className="rounded-xl bg-white border border-[#E5E1D8] p-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E5E1D8]">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-[#0F766E]" />
                <h2 className="text-sm font-semibold text-[#0F2540]">
                  {t.dashboard.notificationsTitle}
                </h2>
              </div>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllNotificationsRead}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  <span>{t.dashboard.markAllRead}</span>
                </button>
              )}
            </div>

            {notifications.length === 0 ? (
              <p className="mt-4 text-xs text-[#5B6F87]">
                {t.dashboard.noNotifications}
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-[#E5E1D8]">
                {notifications.slice(0, 5).map((n) => (
                  <li key={n.id} className="py-3 first:pt-1 last:pb-0">
                    <p
                      className={`text-xs leading-relaxed ${
                        n.read
                          ? 'text-[#5B6F87]'
                          : 'text-[#0F2540] font-medium'
                      }`}
                    >
                      {renderNotifText(n)}
                    </p>
                    <p className="mt-1 text-[11px] font-mono tabular-nums text-[#5B6F87]">
                      {formatShortDate(n.timestamp, language)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="rounded-xl bg-white border border-[#E5E1D8] p-5 space-y-4">
            <h2 className="text-sm font-semibold text-[#0F2540]">
              {t.dashboard.guidanceTitle}
            </h2>
            <div className="space-y-3.5">
              {t.dashboard.guidanceItems.map((item, idx) => (
                <div
                  key={idx}
                  className="pt-3 first:pt-0 border-t first:border-t-0 border-[#E5E1D8]"
                >
                  <p className="text-xs font-semibold text-[#0F2540]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-[#5B6F87] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl bg-white border border-[#E5E1D8] p-5">
            <h2 className="text-sm font-semibold text-[#0F2540]">
              {t.dashboard.helpfulLinksTitle}
            </h2>
            <p className="mt-1 text-xs text-[#5B6F87]">
              {t.dashboard.helpfulLinkDisclaimer}
            </p>
            <div className="mt-3 space-y-2 text-xs font-medium text-[#1D4ED8]">
              <button
                type="button"
                onClick={() => setCurrentPage('applications')}
                className="flex items-center gap-2 hover:underline"
              >
                <FolderKanban className="w-3.5 h-3.5" />
                <span>{t.nav.applications}</span>
              </button>
              <button
                type="button"
                onClick={() => setCurrentPage('analytics')}
                className="flex items-center gap-2 hover:underline"
              >
                <ArrowRight className="w-3.5 h-3.5" />
                <span>{t.nav.analytics}</span>
              </button>
              <button
                type="button"
                onClick={() => setCurrentPage('support')}
                className="flex items-center gap-2 hover:underline"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{t.nav.support}</span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
