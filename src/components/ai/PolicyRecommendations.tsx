import { useState } from 'react'
import { useGemini } from '@hooks/useGemini'
import Button from '@components/common/Button'
import Card from '@components/common/Card'
import Loader from '@components/common/Loader'
import './PolicyRecommendations.css'

interface UserProfile {
  age: number
  occupation: string
  familyStatus: string
  currentPolicies: string[]
  budget: string
}

const PolicyRecommendations = () => {
  const [profile, setProfile] = useState<UserProfile>({
    age: 35,
    occupation: '',
    familyStatus: '',
    currentPolicies: [],
    budget: '',
  })
  const [recommendations, setRecommendations] = useState<string>('')
  const { getRecommendations, isLoading, error } = useGemini()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const result = await getRecommendations(profile)
      setRecommendations(result)
    } catch (err) {
      console.error('Error getting recommendations:', err)
    }
  }

  return (
    <div className="policy-recommendations">
      <Card>
        <h2>AI-Powered Policy Recommendations</h2>
        <p className="policy-recommendations__subtitle">
          Get personalized insurance recommendations based on your profile
        </p>

        <form onSubmit={handleSubmit} className="policy-recommendations__form">
          <div className="form-group">
            <label htmlFor="age">Age</label>
            <input
              id="age"
              type="number"
              value={profile.age}
              onChange={e => setProfile({ ...profile, age: parseInt(e.target.value) })}
              required
              min="18"
              max="100"
            />
          </div>

          <div className="form-group">
            <label htmlFor="occupation">Occupation</label>
            <input
              id="occupation"
              type="text"
              value={profile.occupation}
              onChange={e => setProfile({ ...profile, occupation: e.target.value })}
              required
              placeholder="e.g., Software Engineer"
            />
          </div>

          <div className="form-group">
            <label htmlFor="familyStatus">Family Status</label>
            <select
              id="familyStatus"
              value={profile.familyStatus}
              onChange={e => setProfile({ ...profile, familyStatus: e.target.value })}
              required
            >
              <option value="">Select...</option>
              <option value="Single">Single</option>
              <option value="Married">Married</option>
              <option value="Married with children">Married with children</option>
              <option value="Single parent">Single parent</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="budget">Monthly Budget</label>
            <input
              id="budget"
              type="text"
              value={profile.budget}
              onChange={e => setProfile({ ...profile, budget: e.target.value })}
              required
              placeholder="e.g., $500/month"
            />
          </div>

          <Button type="submit" disabled={isLoading} fullWidth>
            {isLoading ? 'Generating Recommendations...' : 'Get AI Recommendations'}
          </Button>
        </form>

        {error && <div className="policy-recommendations__error">{error}</div>}

        {isLoading && (
          <div className="policy-recommendations__loading">
            <Loader />
            <p>Our AI is analyzing your profile...</p>
          </div>
        )}

        {recommendations && !isLoading && (
          <div className="policy-recommendations__results">
            <h3>Your Personalized Recommendations</h3>
            <div className="policy-recommendations__content">
              <pre>{recommendations}</pre>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}

export default PolicyRecommendations
