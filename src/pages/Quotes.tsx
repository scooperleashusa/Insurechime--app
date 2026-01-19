import React, { useEffect } from 'react'
import { useQuote } from '@hooks/useQuote'
import Card from '@components/common/Card'
import Button from '@components/common/Button'
import Loader from '@components/common/Loader'
import { formatCurrency, formatDate } from '@utils/formatting'
import './Quotes.css'

const Quotes: React.FC = () => {
  const { quotes, loadQuotes, isLoading } = useQuote()

  useEffect(() => {
    loadQuotes()
  }, [])

  if (isLoading) {
    return <Loader fullScreen text="Loading quotes..." />
  }

  return (
    <div className="quotes-page">
      <div className="page-header">
        <h1>My Quotes</h1>
        <Button>Request New Quote</Button>
      </div>

      {quotes.length > 0 ? (
        <div className="quotes-grid">
          {quotes.map(quote => (
            <Card
              key={quote.id}
              title={`${quote.policyType} Insurance`}
              subtitle={`Quote #${quote.quoteNumber}`}
              hoverable
            >
              <div className="quote-info">
                <div className="info-row">
                  <span className="info-label">Status:</span>
                  <span className={`quote-status status-${quote.status}`}>
                    {quote.status}
                  </span>
                </div>
                <div className="info-row">
                  <span className="info-label">Monthly Premium:</span>
                  <span className="info-value">{formatCurrency(quote.monthlyPremium)}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Annual Premium:</span>
                  <span className="info-value">{formatCurrency(quote.annualPremium)}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Coverage Amount:</span>
                  <span className="info-value">{formatCurrency(quote.coverageAmount)}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Valid Until:</span>
                  <span className="info-value">{formatDate(quote.validUntil)}</span>
                </div>
              </div>
              {quote.status === 'ready' && (
                <Button fullWidth>Accept Quote</Button>
              )}
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <div className="empty-state">
            <p>You don't have any quotes yet</p>
            <Button>Request Your First Quote</Button>
          </div>
        </Card>
      )}
    </div>
  )
}

export default Quotes
