import { IconMoon, IconSun } from '@tabler/icons-react';
import { useTheme } from '@context/ThemeProvider';
import { usePopoverPanel } from '@components/hooks';
import { THEME_OPTIONS } from './themeOptions';

export function useThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const panel = usePopoverPanel({ closeOnEscape: false });

  const ActiveIcon = resolvedTheme === 'dark' ? IconMoon : IconSun;

  const selectTheme = (value: typeof theme) => {
    setTheme(value);
    panel.close();
  };

  return {
    ...panel,
    theme,
    ActiveIcon,
    options: THEME_OPTIONS,
    selectTheme,
  };
}
