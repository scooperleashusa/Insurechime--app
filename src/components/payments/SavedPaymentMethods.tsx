import React, { useState, useEffect, useCallback } from 'react'
import { listPaymentMethods, setDefaultPaymentMethod, detachPaymentMethod } from '@services/stripeService'
import { PaymentMethodInfo } from '@types/payment.types'
import '../Payments.css'

export const SavedPaymentMethods: React.FC = () => {
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodInfo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadPaymentMethods()
  }, [])

  const loadPaymentMethods = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const methods = await listPaymentMethods()
      setPaymentMethods(methods)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load payment methods'
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  const handleSetDefault = useCallback(
    async (methodId: string) => {
      try {
        await setDefaultPaymentMethod(methodId)
        loadPaymentMethods()
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to set default payment method')
      }
    },
    [loadPaymentMethods]
  )

  const handleRemoveMethod = useCallback(
    async (methodId: string) => {
      if (!window.confirm('Are you sure you want to remove this payment method?')) {
        return
      }
      try {
        await detachPaymentMethod(methodId)
        loadPaymentMethods()
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to remove payment method')
      }
    },
    [loadPaymentMethods]
  )

  if (loading) {
    return <div className="payment-methods-loading">Loading payment methods...</div>
  }

  if (error) {
    return <div className="payment-methods-error">Error: {error}</div>
  }

  if (paymentMethods.length === 0) {
    return <div className="payment-methods-empty">No saved payment methods. Add one to get started.</div>
  }

  return (
    <div className="saved-payment-methods">
      <h3>Saved Payment Methods</h3>
      <div className="payment-methods-list">
        {paymentMethods.map((method) => (
          <div key={method.id} className={`payment-method-card ${method.isDefault ? 'default' : ''}`}>
            <div className="method-details">
              <div className="method-type">{method.type.toUpperCase()}</div>
              <div className="method-number">•••• {method.last4}</div>
              {method.expiryMonth && method.expiryYear && (
                <div className="method-expiry">
                  Expires: {method.expiryMonth}/{method.expiryYear}
                </div>
              )}
              <div className="method-holder">{method.holderName}</div>
            </div>

            <div className="method-actions">
              {!method.isDefault && (
                <button
                  className="btn-secondary"
                  onClick={() => handleSetDefault(method.id)}
                >
                  Set as Default
                </button>
              )}
              {method.isDefault && <span className="badge-default">Default</span>}
              <button
                className="btn-danger"
                onClick={() => handleRemoveMethod(method.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SavedPaymentMethods
