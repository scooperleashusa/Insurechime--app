export type QuoteStatus = 'pending' | 'ready' | 'accepted' | 'declined' | 'expired'

export interface Quote {
  id: string
  userId: string
  quoteNumber: string
  policyType: string
  status: QuoteStatus
  monthlyPremium: number
  annualPremium: number
  coverageAmount: number
  deductible: number
  coverageDetails: CoverageOption[]
  validUntil: string
  createdAt: string
  updatedAt: string
}

export interface CoverageOption {
  id: string
  name: string
  description: string
  amount: number
  included: boolean
}

export interface QuoteRequest {
  policyType: string
  coverageAmount: number
  deductible: number
  personalInfo: PersonalInfo
  additionalInfo?: Record<string, any>
}

export interface PersonalInfo {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: Address
  dateOfBirth: string
}

export interface Address {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface QuoteState {
  quotes: Quote[]
  selectedQuote: Quote | null
  isLoading: boolean
  error: string | null
}
