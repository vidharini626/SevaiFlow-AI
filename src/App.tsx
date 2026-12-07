import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { GlobalHeader } from './components/GlobalHeader';
import { Sidebar } from './components/Sidebar';
import { LandingPage } from './pages/LandingPage';
import { OverviewPage } from './pages/OverviewPage';
import { AssistantPage } from './pages/AssistantPage';
import { ApplicationWizardPage } from './pages/ApplicationWizardPage';
import { ApplicationsTrackerPage } from './pages/ApplicationsTrackerPage';
import { DocumentChecklistPage } from './pages/DocumentChecklistPage';
import { SupportPage } from './pages/SupportPage';
import { OfficerDashboardPage } from './pages/OfficerDashboardPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { ProfilePage } from './pages/ProfilePage';

function AppShell() {
  const { currentPage, toastMessage } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isLanding = currentPage === 'landing';

  const renderWorkspacePage = () => {
    switch (currentPage) {
      case 'overview':
        return <OverviewPage />;
      case 'assistant':
        return <AssistantPage />;
      case 'apply':
        return <ApplicationWizardPage />;
      case 'applications':
        return <ApplicationsTrackerPage />;
      case 'documents':
        return <DocumentChecklistPage />;
      case 'support':
        return <SupportPage />;
      case 'officer':
        return <OfficerDashboardPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <OverviewPage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0F2540] flex flex-col">
      <GlobalHeader
        showLandingNav={isLanding}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
      />

      {isLanding ? (
        <LandingPage />
      ) : (
        <div className="flex-1 max-w-[1440px] w-full mx-auto flex">
          <Sidebar
            mobileOpen={mobileMenuOpen}
            onCloseMobile={() => setMobileMenuOpen(false)}
          />
          <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            {renderWorkspacePage()}
          </main>
        </div>
      )}

      {/* Accessible Live Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm rounded-xl bg-[#0F2540] text-white px-4 py-3 shadow-lg border border-white/10 flex items-center gap-2.5 text-sm"
        >
          <CheckCircle2 className="w-4 h-4 text-[#5EEAD4] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
