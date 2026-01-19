import React, { useEffect } from 'react'
import { usePayment } from '@hooks/usePayment'
import Card from '@components/common/Card'
import Button from '@components/common/Button'
import Loader from '@components/common/Loader'
import { formatCurrency, formatDate } from '@utils/formatting'
import './Payments.css'

const Payments: React.FC = () => {
  const { payments, paymentMethods, loadPayments, loadPaymentMethods, isLoading } = usePayment()

  useEffect(() => {
    loadPayments()
    loadPaymentMethods()
  }, [])

  if (isLoading) {
    return <Loader fullScreen text="Loading payments..." />
  }

  return (
    <div className="payments-page">
      <div className="page-header">
        <h1>Payments</h1>
        <Button>Make a Payment</Button>
      </div>

      <Card title="Payment Methods" className="payment-methods-section">
        {paymentMethods.length > 0 ? (
          <div className="payment-methods-list">
            {paymentMethods.map(method => (
              <div key={method.id} className="payment-method-item">
                <div>
                  <div className="method-type">{method.type}</div>
                  <div className="method-details">•••• {method.last4}</div>
                </div>
                {method.isDefault && <span className="default-badge">Default</span>}
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-state">No payment methods added</p>
        )}
        <Button variant="outline" size="small">
          Add Payment Method
        </Button>
      </Card>

      <Card title="Payment History" className="payment-history-section">
        {payments.length > 0 ? (
          <div className="payments-list">
            {payments.map(payment => (
              <div key={payment.id} className="payment-item">
                <div>
                  <div className="payment-description">{payment.description}</div>
                  <div className="payment-date">{formatDate(payment.paidAt)}</div>
                </div>
                <div>
                  <div className="payment-amount">{formatCurrency(payment.amount)}</div>
                  <div className={`payment-status status-${payment.status}`}>
                    {payment.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-state">No payment history</p>
        )}
      </Card>
    </div>
  )
}

export default Payments
