import { useLocation } from 'react-router-dom';
import type { SidebarMenuItem } from './menuItems';

export function useSidebar() {
  const location = useLocation();

  const isItemActive = (item: SidebarMenuItem) =>
    item.label === 'محصولات' && location.pathname.startsWith('/products');

  return { isItemActive };
}
