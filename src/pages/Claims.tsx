import React, { useEffect, useState } from 'react'
import { useClaim } from '@hooks/useClaim'
import Card from '@components/common/Card'
import Button from '@components/common/Button'
import Loader from '@components/common/Loader'
import { formatCurrency, formatDate } from '@utils/formatting'
import { CLAIM_STATUS_LABELS, CLAIM_TYPE_LABELS } from '@constants/claimStatus'
import './Claims.css'

const Claims: React.FC = () => {
  const { claims, loadClaims, isLoading } = useClaim()
  const [showNewClaimForm, setShowNewClaimForm] = useState(false)

  useEffect(() => {
    loadClaims()
  }, [])

  if (isLoading) {
    return <Loader fullScreen text="Loading claims..." />
  }

  return (
    <div className="claims-page">
      <div className="page-header">
        <h1>My Claims</h1>
        <Button onClick={() => setShowNewClaimForm(true)}>File New Claim</Button>
      </div>

      {claims.length > 0 ? (
        <div className="claims-list">
          {claims.map(claim => (
            <Card
              key={claim.id}
              title={`Claim #${claim.claimNumber}`}
              subtitle={CLAIM_TYPE_LABELS[claim.type]}
              hoverable
            >
              <div className="claim-info">
                <div className="info-row">
                  <span className="info-label">Status:</span>
                  <span className={`claim-status status-${claim.status}`}>
                    {CLAIM_STATUS_LABELS[claim.status]}
                  </span>
                </div>
                <div className="info-row">
                  <span className="info-label">Amount:</span>
                  <span className="info-value">{formatCurrency(claim.amount)}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Incident Date:</span>
                  <span className="info-value">{formatDate(claim.incidentDate)}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Submitted:</span>
                  <span className="info-value">{formatDate(claim.submittedDate)}</span>
                </div>
              </div>
              <p className="claim-description">{claim.description}</p>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <div className="empty-state">
            <p>You don't have any claims yet</p>
            <Button onClick={() => setShowNewClaimForm(true)}>File Your First Claim</Button>
          </div>
        </Card>
      )}
    </div>
  )
}

export default Claims
