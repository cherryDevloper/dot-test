import type { ReactNode } from 'react';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen p-2 sm:p-4">
      <div className="mx-auto flex h-[calc(100vh-1rem)] max-w-[1600px] flex-col overflow-hidden rounded-[var(--border-radius-lg)] border border-[var(--color-border-tertiary)] bg-[var(--color-background-primary)] sm:h-[calc(100vh-2rem)]">
        {children}
      </div>
    </div>
  );
}
