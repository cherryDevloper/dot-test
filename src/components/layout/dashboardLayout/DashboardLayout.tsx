import type { ReactNode } from 'react';
import { AppHeader } from '../appHeader';
import { Sidebar } from '../sidebar';

interface DashboardLayoutProps {
  header?: ReactNode;
  children: ReactNode;
  sidebarOpen: boolean;
  collapsed: boolean;
  onMenuClick: () => void;
  onToggleCollapse: () => void;
  onCloseSidebar: () => void;
}

export function DashboardLayout({
  header,
  children,
  sidebarOpen,
  collapsed,
  onMenuClick,
  onToggleCollapse,
  onCloseSidebar,
}: DashboardLayoutProps) {
  return (
    <div className="dashboard-shell">
      <AppHeader sidebarOpen={sidebarOpen} onMenuClick={onMenuClick} />

      <div className="flex min-h-0 flex-1 overflow-hidden">
        {sidebarOpen && (
          <>
            <button
              type="button"
              aria-label="بستن منو"
              className="fixed inset-0 z-[60] bg-[var(--color-overlay)] lg:hidden"
              onClick={onCloseSidebar}
            />
            <div className="fixed inset-y-0 start-0 z-[70] w-[min(280px,85vw)] lg:hidden">
              <Sidebar
                collapsed={false}
                onNavigate={onCloseSidebar}
                onClose={onCloseSidebar}
              />
            </div>
          </>
        )}

        <div
          className={`sidebar-rail hidden h-full shrink-0 transition-[width] duration-200 ease-in-out lg:block ${
            collapsed ? 'w-16' : 'w-[220px]'
          }`}
        >
          <Sidebar collapsed={collapsed} onToggleCollapse={onToggleCollapse} />
        </div>

        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          {header}
          <div className="flex min-h-0 flex-1 flex-col overflow-auto p-4">{children}</div>
        </div>
      </div>
    </div>
  );
}
