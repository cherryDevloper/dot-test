import { IconMenu2, IconPackage, IconX } from '@tabler/icons-react';
import { ThemeToggle } from '@components/ui';
import { IconButton } from '@components/ui';

interface AppHeaderProps {
  title?: string;
  sidebarOpen: boolean;
  onMenuClick: () => void;
}

export function AppHeader({
  title = 'پنل تستی دات وان',
  sidebarOpen,
  onMenuClick,
}: AppHeaderProps) {
  return (
    <header className="flex shrink-0 items-center justify-between gap-4 border-b border-[var(--color-border-tertiary)] bg-[var(--color-background-primary)] px-4 py-3 sm:px-5">
      <div className="flex min-w-0 items-center gap-3">
        <IconButton
          className="shrink-0 lg:hidden"
          aria-label={sidebarOpen ? 'بستن منو' : 'باز کردن منو'}
          onClick={onMenuClick}
        >
          {sidebarOpen ? <IconX size={16} /> : <IconMenu2 size={16} />}
        </IconButton>
        <div className="flex min-w-0 items-center gap-2">
          <IconPackage size={20} className="shrink-0 text-[var(--color-brand)]" aria-hidden="true" />
          <h1 className="truncate text-base font-semibold sm:text-lg">{title}</h1>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <ThemeToggle />
        <div className="hidden min-w-0 sm:block">
          <div className="truncate text-sm font-medium">شراره شادلو</div>
        </div>
      </div>
    </header>
  );
}
