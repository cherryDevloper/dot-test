import {
  IconChevronLeft,
  IconChevronRight,
  IconPackage,
  IconX,
} from '@tabler/icons-react';
import { NavLink } from 'react-router-dom';
import { IconButton } from '@components/ui';
import { SIDEBAR_MENU_ITEMS } from './menuItems';
import { useSidebar } from './useSidebar';

interface SidebarProps {
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  onNavigate?: () => void;
  onClose?: () => void;
}

export function Sidebar({
  collapsed = false,
  onToggleCollapse,
  onNavigate,
  onClose,
}: SidebarProps) {
  const { isItemActive } = useSidebar();

  return (
    <aside
      className={`flex h-full min-h-0 flex-col border-e border-[var(--color-border-tertiary)] bg-[var(--color-background-secondary)] ${
        collapsed ? 'px-2 py-4' : 'px-4 py-5'
      }`}
    >
      <div
        className={`shrink-0 border-b border-[var(--color-border-tertiary)] ${
          collapsed
            ? 'flex flex-col items-center gap-3 pb-4'
            : 'flex items-center justify-between gap-2 pb-4'
        }`}
      >
        <div
          className={`flex items-center gap-2 font-medium text-[var(--color-text-primary)] ${
            collapsed ? 'justify-center' : 'min-w-0 text-base'
          }`}
          title={collapsed ? 'محصولات' : undefined}
        >
          <IconPackage size={20} className="shrink-0 text-[var(--color-brand)]" aria-hidden="true" />
          {!collapsed && <span className="truncate">محصولات</span>}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {onClose && (
            <IconButton aria-label="بستن منو" onClick={onClose} className="lg:hidden">
              <IconX size={16} />
            </IconButton>
          )}

          {onToggleCollapse && !collapsed && (
            <IconButton
              aria-label="جمع کردن منو"
              onClick={onToggleCollapse}
              className="hidden lg:inline-flex"
              title="جمع کردن منو"
            >
              <IconChevronRight size={16} />
            </IconButton>
          )}
        </div>
      </div>

      <nav
        className={`flex min-h-0 flex-1 flex-col overflow-y-auto ${
          collapsed ? 'items-center gap-1 py-3' : 'gap-0.5 py-4'
        }`}
        aria-label="منوی اصلی"
      >
        {!collapsed && (
          <div className="mb-2 px-2.5 text-xs font-medium uppercase tracking-wider text-[var(--color-text-tertiary)]">
            منو
          </div>
        )}

        {SIDEBAR_MENU_ITEMS.map((item) => {
          const Icon = item.icon;
          const itemClass = collapsed
            ? 'flex h-10 w-10 items-center justify-center rounded-[var(--border-radius-md)]'
            : 'flex items-center gap-2 rounded-[var(--border-radius-md)] px-2.5 py-2';

          if (item.disabled) {
            return (
              <div
                key={item.label}
                title={item.label}
                className={`${itemClass} cursor-not-allowed text-sm text-[var(--color-text-tertiary)] opacity-60`}
              >
                <Icon size={18} aria-hidden="true" />
                {!collapsed && item.label}
              </div>
            );
          }

          return (
            <NavLink
              key={item.label}
              to={item.to}
              title={collapsed ? item.label : undefined}
              onClick={onNavigate}
              className={() => {
                const active = isItemActive(item);
                return `${itemClass} text-sm transition-colors ${
                  active
                    ? 'bg-[var(--color-brand-muted)] font-medium text-[var(--color-brand-text)]'
                    : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-background-primary)]'
                }`;
              }}
            >
              <Icon size={18} className="shrink-0" aria-hidden="true" />
              {!collapsed && item.label}
            </NavLink>
          );
        })}
      </nav>

      {collapsed && onToggleCollapse && (
        <div className="hidden shrink-0 border-t border-[var(--color-border-tertiary)] pt-3 lg:flex lg:justify-center">
          <IconButton
            aria-label="باز کردن منو"
            onClick={onToggleCollapse}
            title="باز کردن منو"
          >
            <IconChevronLeft size={16} />
          </IconButton>
        </div>
      )}
    </aside>
  );
}
