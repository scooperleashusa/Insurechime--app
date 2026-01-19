import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@hooks/useAuth'
import { usePolicy } from '@hooks/usePolicy'
import { useClaim } from '@hooks/useClaim'
import Card from '@components/common/Card'
import Button from '@components/common/Button'
import Loader from '@components/common/Loader'
import { ROUTES } from '@constants/routes'
import { formatCurrency } from '@utils/formatting'
import './Dashboard.css'

const Dashboard: React.FC = () => {
  const { user } = useAuth()
  const { policies, loadPolicies, isLoading: policiesLoading } = usePolicy()
  const { claims, loadClaims, isLoading: claimsLoading } = useClaim()
  const navigate = useNavigate()

  useEffect(() => {
    loadPolicies()
    loadClaims()
  }, [])

  if (policiesLoading || claimsLoading) {
    return <Loader fullScreen text="Loading dashboard..." />
  }

  const activePolicies = policies.filter(p => p.status === 'active')
  const pendingClaims = claims.filter(c => c.status === 'submitted' || c.status === 'under_review')
  const totalCoverage = activePolicies.reduce((sum, p) => sum + p.coverageAmount, 0)

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Welcome back, {user?.firstName}!</h1>
        <p>Here's an overview of your insurance portfolio</p>
      </div>

      <div className="stats-grid">
        <Card className="stat-card">
          <div className="stat-content">
            <div className="stat-label">Active Policies</div>
            <div className="stat-value">{activePolicies.length}</div>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-content">
            <div className="stat-label">Total Coverage</div>
            <div className="stat-value">{formatCurrency(totalCoverage)}</div>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-content">
            <div className="stat-label">Pending Claims</div>
            <div className="stat-value">{pendingClaims.length}</div>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-content">
            <div className="stat-label">All Claims</div>
            <div className="stat-value">{claims.length}</div>
          </div>
        </Card>
      </div>

      <div className="dashboard-sections">
        <Card
          title="Quick Actions"
          className="quick-actions-card"
        >
          <div className="quick-actions">
            <Button onClick={() => navigate(ROUTES.QUOTES)}>Get New Quote</Button>
            <Button onClick={() => navigate(ROUTES.CLAIMS)} variant="outline">
              File a Claim
            </Button>
            <Button onClick={() => navigate(ROUTES.PAYMENTS)} variant="outline">
              Make a Payment
            </Button>
            <Button onClick={() => navigate(ROUTES.POLICIES)} variant="outline">
              View Policies
            </Button>
          </div>
        </Card>

        <Card title="Recent Policies" className="recent-section">
          {activePolicies.length > 0 ? (
            <div className="items-list">
              {activePolicies.slice(0, 3).map(policy => (
                <div key={policy.id} className="list-item" onClick={() => navigate(ROUTES.POLICIES)}>
                  <div>
                    <div className="item-title">{policy.policyNumber}</div>
                    <div className="item-subtitle">{policy.type} Insurance</div>
                  </div>
                  <div className="item-value">{formatCurrency(policy.premium)}/mo</div>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-state">No active policies</p>
          )}
        </Card>

        <Card title="Recent Claims" className="recent-section">
          {claims.length > 0 ? (
            <div className="items-list">
              {claims.slice(0, 3).map(claim => (
                <div key={claim.id} className="list-item" onClick={() => navigate(ROUTES.CLAIMS)}>
                  <div>
                    <div className="item-title">{claim.claimNumber}</div>
                    <div className="item-subtitle">{claim.status}</div>
                  </div>
                  <div className="item-value">{formatCurrency(claim.amount)}</div>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-state">No claims filed</p>
          )}
        </Card>
      </div>
    </div>
  )
}

export default Dashboard
