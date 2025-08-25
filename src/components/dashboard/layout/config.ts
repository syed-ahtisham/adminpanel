import type { NavItemConfig } from '@/types/nav';
import { paths } from '@/paths';

export const navItems = [
  { key: 'overview', title: 'Overview', href: paths.dashboard.overview, icon: 'chart-pie' },

  { key: 'products', title: 'products', href: paths.dashboard.products, icon: 'users' },
  { key: 'category', title: 'category', href: paths.dashboard.category, icon: 'users' },
  { key: 'users', title: 'users', href: paths.dashboard.users, icon: 'users' },
  { key: 'orders', title: 'orders', href: paths.dashboard.orders, icon: 'users' },

  { key: 'integrations', title: 'integrations', href: paths.dashboard.integrations, icon: 'plugs-connected' },
  { key: 'settings', title: 'Settings', href: paths.dashboard.settings, icon: 'gear-six' },
  { key: 'account', title: 'Account', href: paths.dashboard.account, icon: 'user' },
  { key: 'error', title: 'Error', href: paths.errors.notFound, icon: 'x-square' },
] satisfies NavItemConfig[];
