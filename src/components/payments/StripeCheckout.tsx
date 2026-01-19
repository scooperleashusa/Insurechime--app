import React, { useState, useEffect, useCallback } from 'react'
import { Stripe, StripeElements } from '@stripe/stripe-js'
import { Elements } from '@stripe/react-stripe-js'
import { getStripe } from '@config/stripe.config'
import StripePaymentForm from './StripePaymentForm'
import '../Payments.css'

interface StripeCheckoutProps {
  policyId: string
  amount: number
  description?: string
  onSuccess?: (paymentIntentId: string) => void
  onError?: (error: string) => void
  savePaymentMethod?: boolean
}

export const StripeCheckout: React.FC<StripeCheckoutProps> = ({
  policyId,
  amount,
  description,
  onSuccess,
  onError,
  savePaymentMethod = false,
}) => {
  const [stripe, setStripe] = useState<Stripe | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const initializeStripe = async () => {
      try {
        setLoading(true)
        const stripeInstance = await getStripe()
        if (!stripeInstance) {
          throw new Error('Failed to initialize Stripe. Check your configuration.')
        }
        setStripe(stripeInstance)
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to initialize Stripe'
        setError(message)
        onError?.(message)
      } finally {
        setLoading(false)
      }
    }

    initializeStripe()
  }, [onError])

  if (loading) {
    return <div className="stripe-checkout-loading">Initializing payment system...</div>
  }

  if (error) {
    return <div className="stripe-checkout-error">Error: {error}</div>
  }

  if (!stripe) {
    return <div className="stripe-checkout-error">Stripe is not available</div>
  }

  return (
    <div className="stripe-checkout-container">
      <Elements stripe={stripe}>
        <StripePaymentForm
          policyId={policyId}
          amount={amount}
          description={description}
          onSuccess={onSuccess}
          onError={onError}
          savePaymentMethod={savePaymentMethod}
        />
      </Elements>
    </div>
  )
}

export default StripeCheckout
