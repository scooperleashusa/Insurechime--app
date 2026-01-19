export type PolicyType = 'auto' | 'home' | 'life' | 'health' | 'business'
export type PolicyStatus = 'active' | 'pending' | 'expired' | 'cancelled'

export interface Policy {
  id: string
  userId: string
  policyNumber: string
  type: PolicyType
  status: PolicyStatus
  startDate: string
  endDate: string
  premium: number
  coverageAmount: number
  deductible: number
  description: string
  documents: PolicyDocument[]
  createdAt: string
  updatedAt: string
}

export interface PolicyDocument {
  id: string
  name: string
  url: string
  type: string
  uploadedAt: string
}

export interface PolicyState {
  policies: Policy[]
  selectedPolicy: Policy | null
  isLoading: boolean
  error: string | null
}
