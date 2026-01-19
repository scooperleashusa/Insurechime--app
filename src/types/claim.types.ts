export type ClaimStatus = 'submitted' | 'under_review' | 'approved' | 'denied' | 'paid'
export type ClaimType = 'accident' | 'theft' | 'damage' | 'medical' | 'other'

export interface Claim {
  id: string
  userId: string
  policyId: string
  claimNumber: string
  type: ClaimType
  status: ClaimStatus
  amount: number
  description: string
  incidentDate: string
  submittedDate: string
  updatedDate: string
  documents: ClaimDocument[]
  notes: ClaimNote[]
}

export interface ClaimDocument {
  id: string
  name: string
  url: string
  type: string
  uploadedAt: string
}

export interface ClaimNote {
  id: string
  content: string
  author: string
  createdAt: string
}

export interface ClaimState {
  claims: Claim[]
  selectedClaim: Claim | null
  isLoading: boolean
  error: string | null
}
