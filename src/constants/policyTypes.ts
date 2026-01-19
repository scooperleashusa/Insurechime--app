export const POLICY_TYPES = {
  AUTO: 'auto',
  HOME: 'home',
  LIFE: 'life',
  HEALTH: 'health',
  BUSINESS: 'business',
} as const

export const POLICY_TYPE_LABELS: Record<string, string> = {
  [POLICY_TYPES.AUTO]: 'Auto Insurance',
  [POLICY_TYPES.HOME]: 'Home Insurance',
  [POLICY_TYPES.LIFE]: 'Life Insurance',
  [POLICY_TYPES.HEALTH]: 'Health Insurance',
  [POLICY_TYPES.BUSINESS]: 'Business Insurance',
}

export const POLICY_STATUSES = {
  ACTIVE: 'active',
  PENDING: 'pending',
  EXPIRED: 'expired',
  CANCELLED: 'cancelled',
} as const

export const POLICY_STATUS_LABELS: Record<string, string> = {
  [POLICY_STATUSES.ACTIVE]: 'Active',
  [POLICY_STATUSES.PENDING]: 'Pending',
  [POLICY_STATUSES.EXPIRED]: 'Expired',
  [POLICY_STATUSES.CANCELLED]: 'Cancelled',
}

export const POLICY_STATUS_COLORS: Record<string, string> = {
  [POLICY_STATUSES.ACTIVE]: 'green',
  [POLICY_STATUSES.PENDING]: 'orange',
  [POLICY_STATUSES.EXPIRED]: 'red',
  [POLICY_STATUSES.CANCELLED]: 'gray',
}
