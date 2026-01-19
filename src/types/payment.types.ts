export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded' | 'processing'
export type PaymentMethod = 'credit_card' | 'debit_card' | 'bank_transfer' | 'paypal' | 'stripe'
export type StripePaymentStatus = 'succeeded' | 'processing' | 'requires_payment_method' | 'requires_action'

export interface Payment {
  id: string
  userId: string
  policyId: string
  amount: number
  currency?: string
  status: PaymentStatus
  method: PaymentMethod
  transactionId: string
  stripePaymentIntentId?: string
  description: string
  paidAt: string
  createdAt: string
}

export interface PaymentMethodInfo {
  id: string
  type: PaymentMethod
  last4: string
  expiryMonth?: string
  expiryYear?: string
  holderName: string
  isDefault: boolean
  stripePaymentMethodId?: string
}

export interface StripePaymentMethodCard {
  id: string
  brand: string
  last4: string
  exp_month: number
  exp_year: number
  holderName?: string
}

export interface StripePaymentIntent {
  id: string
  clientSecret: string
  amount: number
  currency: string
  status: StripePaymentStatus
  customerId?: string
}

export interface StripeSetupIntent {
  id: string
  clientSecret: string
  status: string
}

export interface PaymentState {
  payments: Payment[]
  paymentMethods: PaymentMethodInfo[]
  isLoading: boolean
  error: string | null
  stripeCustomerId?: string
}

export interface CreatePaymentParams {
  amount: number
  currency?: string
  policyId: string
  description?: string
  paymentMethodId?: string
  savePaymentMethod?: boolean
}

export interface ConfirmPaymentParams {
  paymentIntentId: string
  paymentMethodId?: string
  returnUrl?: string
}
