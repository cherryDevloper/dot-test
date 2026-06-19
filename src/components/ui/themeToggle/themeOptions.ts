import {
  IconDeviceDesktop,
  IconMoon,
  IconSun,
} from '@tabler/icons-react';
import type { Theme } from '@lib/theme';

export const THEME_OPTIONS: { value: Theme; label: string; icon: typeof IconSun }[] = [
  { value: 'light', label: 'روشن', icon: IconSun },
  { value: 'dark', label: 'تیره', icon: IconMoon },
  { value: 'system', label: 'سیستم', icon: IconDeviceDesktop },
];
