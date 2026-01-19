export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  POLICIES: '/policies',
  POLICY_DETAILS: '/policies/:id',
  CLAIMS: '/claims',
  CLAIM_DETAILS: '/claims/:id',
  QUOTES: '/quotes',
  QUOTE_DETAILS: '/quotes/:id',
  PAYMENTS: '/payments',
  PROFILE: '/profile',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
} as const

export type RouteKey = keyof typeof ROUTES
