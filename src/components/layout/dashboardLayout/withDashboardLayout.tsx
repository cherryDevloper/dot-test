import type { ComponentType, ReactNode } from 'react';
import { DashboardLayout } from './DashboardLayout';
import { useDashboardLayout } from './useDashboardLayout';

interface WithDashboardLayoutOptions<P> {
  renderHeader?: (props: P) => ReactNode;
}

export function withDashboardLayout<P extends object>(
  Page: ComponentType<P>,
  options?: WithDashboardLayoutOptions<P>,
) {
  return function DashboardLayoutPage(props: P) {
    const {
      sidebarOpen,
      collapsed,
      toggleCollapsed,
      toggleSidebar,
      closeSidebar,
    } = useDashboardLayout();

    const header = options?.renderHeader?.(props);

    return (
      <DashboardLayout
        header={header}
        sidebarOpen={sidebarOpen}
        collapsed={collapsed}
        onMenuClick={toggleSidebar}
        onToggleCollapse={toggleCollapsed}
        onCloseSidebar={closeSidebar}
      >
        <Page {...props} />
      </DashboardLayout>
    );
  };
}
