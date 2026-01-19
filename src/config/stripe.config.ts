import { loadStripe, Stripe } from '@stripe/stripe-js'

let stripePromise: Promise<Stripe | null>

/**
 * Initialize and return Stripe instance
 * Loads Stripe with the publishable key from environment variables
 */
export const getStripe = (): Promise<Stripe | null> => {
  if (!stripePromise) {
    const publishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY
    if (!publishableKey) {
      console.error('Stripe publishable key is not configured')
      return Promise.resolve(null)
    }
    stripePromise = loadStripe(publishableKey)
  }
  return stripePromise
}

/**
 * Stripe account configuration
 */
export const stripeConfig = {
  accountEmail: import.meta.env.VITE_STRIPE_ACCOUNT_EMAIL || 'maximuseneca@gmail.com',
  publishableKey: import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY,
  isConfigured: !!import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY,
}

/**
 * Stripe API endpoints (for backend)
 */
export const stripeEndpoints = {
  createPaymentIntent: '/api/payments/create-intent',
  createSetupIntent: '/api/payments/setup-intent',
  confirmPayment: '/api/payments/confirm',
  createCustomer: '/api/customers/create',
  listPaymentMethods: '/api/payments/methods',
  attachPaymentMethod: '/api/payments/methods/attach',
  detachPaymentMethod: '/api/payments/methods/detach',
  setDefaultPaymentMethod: '/api/payments/methods/default',
}

export default stripeConfig
