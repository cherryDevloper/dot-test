import type { ComponentType } from 'react';
import type { IconProps } from '@tabler/icons-react';
import {
  IconBox,
  IconCategory,
  IconChartBar,
  IconLayoutDashboard,
  IconSettings,
} from '@tabler/icons-react';

export interface SidebarMenuItem {
  to: string;
  label: string;
  icon: ComponentType<IconProps>;
  disabled?: boolean;
}

export const SIDEBAR_MENU_ITEMS: SidebarMenuItem[] = [
  { to: '/products', label: 'داشبورد', icon: IconLayoutDashboard },
  { to: '/products', label: 'محصولات', icon: IconBox },
  { to: '#', label: 'دسته‌بندی‌ها', icon: IconCategory, disabled: true },
  { to: '#', label: 'گزارش‌ها', icon: IconChartBar, disabled: true },
  { to: '#', label: 'تنظیمات', icon: IconSettings, disabled: true },
];
