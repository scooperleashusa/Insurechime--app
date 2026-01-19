import React, { useState, useCallback } from 'react'
import { Stripe, StripeElements } from '@stripe/stripe-js'
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js'
import { createPaymentIntent, confirmPaymentIntent } from '@services/stripeService'
import { CreatePaymentParams } from '@types/payment.types'
import '../Payments.css'

interface StripePaymentFormProps {
  policyId: string
  amount: number
  description?: string
  onSuccess?: (paymentIntentId: string) => void
  onError?: (error: string) => void
  savePaymentMethod?: boolean
}

export const StripePaymentForm: React.FC<StripePaymentFormProps> = ({
  policyId,
  amount,
  description,
  onSuccess,
  onError,
  savePaymentMethod = false,
}) => {
  const stripe = useStripe()
  const elements = useElements()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()

      if (!stripe || !elements) {
        setError('Stripe is not initialized')
        return
      }

      setLoading(true)
      setError(null)

      try {
        // Step 1: Create Payment Intent
        const paymentParams: CreatePaymentParams = {
          amount,
          policyId,
          description,
          savePaymentMethod,
          currency: 'usd',
        }

        const paymentIntent = await createPaymentIntent(paymentParams)

        // Step 2: Confirm Payment with Card Element
        const cardElement = elements.getElement(CardElement)
        if (!cardElement) {
          throw new Error('Card element not found')
        }

        const { error: paymentError, paymentIntent: confirmedIntent } = await stripe.confirmCardPayment(
          paymentIntent.clientSecret,
          {
            payment_method: {
              card: cardElement,
              billing_details: {
                email: 'maximuseneca@gmail.com',
              },
            },
          }
        )

        if (paymentError) {
          setError(paymentError.message || 'Payment failed')
          onError?.(paymentError.message || 'Payment failed')
        } else if (confirmedIntent?.status === 'succeeded') {
          setSuccess(true)
          onSuccess?.(confirmedIntent.id)
        } else if (confirmedIntent?.status === 'requires_action') {
          // Handle 3D Secure or other authentication
          setError('Additional authentication required')
          onError?.('Additional authentication required')
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : 'An error occurred'
        setError(message)
        onError?.(message)
      } finally {
        setLoading(false)
      }
    },
    [stripe, elements, amount, policyId, description, savePaymentMethod, onSuccess, onError]
  )

  return (
    <form onSubmit={handleSubmit} className="stripe-payment-form">
      <div className="form-group">
        <label htmlFor="card-element">Card Details</label>
        <div className="card-element-container">
          <CardElement
            id="card-element"
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#424770',
                  '::placeholder': {
                    color: '#aab7c4',
                  },
                },
                invalid: {
                  color: '#fa755a',
                },
              },
            }}
          />
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">Payment successful!</div>}

      <div className="payment-summary">
        <p>
          <strong>Amount:</strong> ${(amount / 100).toFixed(2)}
        </p>
        {description && (
          <p>
            <strong>Description:</strong> {description}
          </p>
        )}
      </div>

      <label className="checkbox">
        <input
          type="checkbox"
          defaultChecked={savePaymentMethod}
          disabled={loading}
        />
        Save this card for future payments
      </label>

      <button
        type="submit"
        disabled={!stripe || !elements || loading}
        className="btn-primary"
      >
        {loading ? 'Processing...' : `Pay $${(amount / 100).toFixed(2)}`}
      </button>
    </form>
  )
}

export default StripePaymentForm
