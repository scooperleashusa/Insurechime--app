import { ROUTES } from '@constants/routes'

export interface RouteConfig {
  path: string
  title: string
  requiresAuth: boolean
  icon?: string
}

export const ROUTE_CONFIG: Record<string, RouteConfig> = {
  HOME: {
    path: ROUTES.HOME,
    title: 'Home',
    requiresAuth: false,
  },
  DASHBOARD: {
    path: ROUTES.DASHBOARD,
    title: 'Dashboard',
    requiresAuth: true,
    icon: 'dashboard',
  },
  POLICIES: {
    path: ROUTES.POLICIES,
    title: 'Policies',
    requiresAuth: true,
    icon: 'policy',
  },
  CLAIMS: {
    path: ROUTES.CLAIMS,
    title: 'Claims',
    requiresAuth: true,
    icon: 'claims',
  },
  QUOTES: {
    path: ROUTES.QUOTES,
    title: 'Quotes',
    requiresAuth: true,
    icon: 'quote',
  },
  PAYMENTS: {
    path: ROUTES.PAYMENTS,
    title: 'Payments',
    requiresAuth: true,
    icon: 'payment',
  },
  PROFILE: {
    path: ROUTES.PROFILE,
    title: 'Profile',
    requiresAuth: true,
    icon: 'person',
  },
}
