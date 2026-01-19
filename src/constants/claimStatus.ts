export const CLAIM_STATUSES = {
  SUBMITTED: 'submitted',
  UNDER_REVIEW: 'under_review',
  APPROVED: 'approved',
  DENIED: 'denied',
  PAID: 'paid',
} as const

export const CLAIM_STATUS_LABELS: Record<string, string> = {
  [CLAIM_STATUSES.SUBMITTED]: 'Submitted',
  [CLAIM_STATUSES.UNDER_REVIEW]: 'Under Review',
  [CLAIM_STATUSES.APPROVED]: 'Approved',
  [CLAIM_STATUSES.DENIED]: 'Denied',
  [CLAIM_STATUSES.PAID]: 'Paid',
}

export const CLAIM_STATUS_COLORS: Record<string, string> = {
  [CLAIM_STATUSES.SUBMITTED]: 'blue',
  [CLAIM_STATUSES.UNDER_REVIEW]: 'orange',
  [CLAIM_STATUSES.APPROVED]: 'green',
  [CLAIM_STATUSES.DENIED]: 'red',
  [CLAIM_STATUSES.PAID]: 'purple',
}

export const CLAIM_TYPES = {
  ACCIDENT: 'accident',
  THEFT: 'theft',
  DAMAGE: 'damage',
  MEDICAL: 'medical',
  OTHER: 'other',
} as const

export const CLAIM_TYPE_LABELS: Record<string, string> = {
  [CLAIM_TYPES.ACCIDENT]: 'Accident',
  [CLAIM_TYPES.THEFT]: 'Theft',
  [CLAIM_TYPES.DAMAGE]: 'Property Damage',
  [CLAIM_TYPES.MEDICAL]: 'Medical',
  [CLAIM_TYPES.OTHER]: 'Other',
}
