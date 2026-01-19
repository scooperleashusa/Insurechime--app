import React, { useEffect } from 'react'
import { usePolicy } from '@hooks/usePolicy'
import Card from '@components/common/Card'
import Button from '@components/common/Button'
import Loader from '@components/common/Loader'
import { formatCurrency, formatDate } from '@utils/formatting'
import { POLICY_TYPE_LABELS, POLICY_STATUS_LABELS } from '@constants/policyTypes'
import './Policies.css'

const Policies: React.FC = () => {
  const { policies, loadPolicies, isLoading, selectPolicy } = usePolicy()

  useEffect(() => {
    loadPolicies()
  }, [])

  if (isLoading) {
    return <Loader fullScreen text="Loading policies..." />
  }

  return (
    <div className="policies-page">
      <div className="page-header">
        <h1>My Policies</h1>
        <Button>Get New Quote</Button>
      </div>

      {policies.length > 0 ? (
        <div className="policies-grid">
          {policies.map(policy => (
            <Card
              key={policy.id}
              title={POLICY_TYPE_LABELS[policy.type]}
              subtitle={`Policy #${policy.policyNumber}`}
              hoverable
              onClick={() => selectPolicy(policy)}
            >
              <div className="policy-info">
                <div className="info-row">
                  <span className="info-label">Status:</span>
                  <span className={`policy-status status-${policy.status}`}>
                    {POLICY_STATUS_LABELS[policy.status]}
                  </span>
                </div>
                <div className="info-row">
                  <span className="info-label">Coverage:</span>
                  <span className="info-value">{formatCurrency(policy.coverageAmount)}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Premium:</span>
                  <span className="info-value">{formatCurrency(policy.premium)}/month</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Valid Until:</span>
                  <span className="info-value">{formatDate(policy.endDate)}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <div className="empty-state">
            <p>You don't have any policies yet</p>
            <Button>Get Your First Quote</Button>
          </div>
        </Card>
      )}
    </div>
  )
}

export default Policies
