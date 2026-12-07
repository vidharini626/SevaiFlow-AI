import React from 'react';
import {
  ArrowLeft,
  BarChart3,
  Briefcase,
  CheckSquare,
  FilePlus2,
  FolderKanban,
  HelpCircle,
  LayoutDashboard,
  MessageSquareText,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { AppPage } from '../types';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface NavItemConfig {
  id: AppPage;
  labelKey: keyof ReturnType<typeof useApp>['t']['nav'];
  icon: React.ComponentType<{ className?: string }>;
}

const CITIZEN_ITEMS: NavItemConfig[] = [
  { id: 'overview', labelKey: 'overview', icon: LayoutDashboard },
  { id: 'assistant', labelKey: 'assistant', icon: MessageSquareText },
  { id: 'apply', labelKey: 'apply', icon: FilePlus2 },
  { id: 'applications', labelKey: 'applications', icon: FolderKanban },
  { id: 'documents', labelKey: 'documents', icon: CheckSquare },
  { id: 'support', labelKey: 'support', icon: HelpCircle },
];

const OFFICE_ITEMS: NavItemConfig[] = [
  { id: 'officer', labelKey: 'officer', icon: Briefcase },
  { id: 'analytics', labelKey: 'analytics', icon: BarChart3 },
];

export function Sidebar({ mobileOpen, onCloseMobile }: SidebarProps) {
  const { t, currentPage, setCurrentPage, applications } = useApp();

  const handleSelect = (page: AppPage) => {
    setCurrentPage(page);
    onCloseMobile();
  };

  const navContent = (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
        <div>
          <p className="px-3 mb-2 text-xs font-medium text-[#5B6F87]">
            {t.nav.citizenSection}
          </p>
          <nav aria-label={t.nav.citizenSection} className="space-y-1">
            {CITIZEN_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
                    active
                      ? 'bg-[#0F2540] text-white'
                      : 'text-[#334E6F] hover:bg-[#F4F2EC] hover:text-[#0F2540]'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        active ? 'text-[#5EEAD4]' : 'text-[#5B6F87]'
                      }`}
                    />
                    <span className="truncate">{t.nav[item.labelKey]}</span>
                  </span>
                  {item.id === 'applications' && (
                    <span
                      className={`text-xs font-mono tabular-nums shrink-0 ${
                        active ? 'text-white/80' : 'text-[#5B6F87]'
                      }`}
                    >
                      {applications.length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-[#E5E1D8]">
          <p className="px-3 mb-2 text-xs font-medium text-[#5B6F87]">
            {t.nav.officeSection}
          </p>
          <nav aria-label={t.nav.officeSection} className="space-y-1">
            {OFFICE_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
                    active
                      ? 'bg-[#0F2540] text-white'
                      : 'text-[#334E6F] hover:bg-[#F4F2EC] hover:text-[#0F2540]'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-[#5EEAD4]' : 'text-[#5B6F87]'
                    }`}
                  />
                  <span className="truncate">{t.nav[item.labelKey]}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="p-3 border-t border-[#E5E1D8] space-y-1">
        <button
          type="button"
          onClick={() => handleSelect('profile')}
          aria-current={currentPage === 'profile' ? 'page' : undefined}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
            currentPage === 'profile'
              ? 'bg-[#0F2540] text-white'
              : 'text-[#334E6F] hover:bg-[#F4F2EC] hover:text-[#0F2540]'
          }`}
        >
          <User className="w-4 h-4 shrink-0 text-[#5B6F87]" />
          <span className="truncate">{t.nav.profile}</span>
        </button>
        <button
          type="button"
          onClick={() => handleSelect('landing')}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-[#5B6F87] hover:bg-[#F4F2EC] hover:text-[#0F2540] transition-colors text-left"
        >
          <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{t.nav.backToHome}</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 bg-white border-r border-[#E5E1D8] min-h-[calc(100vh-6rem)]">
        <div className="sticky top-16 h-[calc(100vh-4rem)]">{navContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0F2540]/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[85vw] bg-white h-full shadow-xl flex flex-col">
            <div className="h-14 px-4 border-b border-[#E5E1D8] flex items-center justify-between">
              <span className="font-semibold text-sm text-[#0F2540]">
                {t.brand.name}
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label={t.nav.closeMenu}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#5B6F87] hover:bg-[#F4F2EC]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">{navContent}</div>
          </aside>
        </div>
      )}
    </>
  );
}
