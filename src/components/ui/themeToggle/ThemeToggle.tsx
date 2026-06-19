import { IconCheck } from '@tabler/icons-react';
import { IconButton } from '@components/ui/iconButton';
import { useThemeToggle } from './useThemeToggle';

export function ThemeToggle() {
  const { open, toggle, containerRef, listboxId, theme, ActiveIcon, options, selectTheme } =
    useThemeToggle();

  return (
    <div ref={containerRef} className="relative">
      <IconButton
        aria-label="تغییر تم"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        onClick={toggle}
      >
        <ActiveIcon size={16} />
      </IconButton>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          aria-label="انتخاب تم"
          className="absolute end-0 top-[calc(100%+4px)] z-50 min-w-[9rem] overflow-hidden rounded-[var(--border-radius-md)] border border-[var(--color-border-secondary)] bg-[var(--color-background-primary)] py-1 shadow-lg"
        >
          {options.map(({ value, label, icon: Icon }) => {
            const isSelected = theme === value;
            return (
              <li key={value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  className={`flex w-full items-center justify-between gap-2 px-3 py-2 text-start text-sm transition-colors hover:bg-[var(--color-background-secondary)] ${
                    isSelected
                      ? 'bg-[var(--color-brand-muted)] font-medium text-[var(--color-brand-text)]'
                      : 'text-[var(--color-text-primary)]'
                  }`}
                  onClick={() => selectTheme(value)}
                >
                  <span className="flex items-center gap-2">
                    <Icon size={15} className="shrink-0" />
                    {label}
                  </span>
                  {isSelected && <IconCheck size={14} className="text-[var(--color-brand)]" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
