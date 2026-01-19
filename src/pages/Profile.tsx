import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState, AppDispatch } from '@store/index'
import { fetchProfile } from '@store/slices/userSlice'
import Card from '@components/common/Card'
import Button from '@components/common/Button'
import Loader from '@components/common/Loader'
import './Profile.css'

const Profile: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { profile, isLoading } = useSelector((state: RootState) => state.user)
  const { user } = useSelector((state: RootState) => state.auth)

  useEffect(() => {
    dispatch(fetchProfile())
  }, [])

  if (isLoading) {
    return <Loader fullScreen text="Loading profile..." />
  }

  return (
    <div className="profile-page">
      <div className="page-header">
        <h1>My Profile</h1>
        <Button>Edit Profile</Button>
      </div>

      <div className="profile-content">
        <Card title="Personal Information">
          <div className="profile-info">
            <div className="info-row">
              <span className="info-label">Name:</span>
              <span className="info-value">
                {user?.firstName} {user?.lastName}
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">Email:</span>
              <span className="info-value">{user?.email}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Phone:</span>
              <span className="info-value">{profile?.phone || 'Not provided'}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Member Since:</span>
              <span className="info-value">
                {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
              </span>
            </div>
          </div>
        </Card>

        <Card title="Security">
          <div className="security-actions">
            <Button variant="outline">Change Password</Button>
            <Button variant="outline">Enable Two-Factor Auth</Button>
          </div>
        </Card>

        <Card title="Preferences">
          <div className="preferences-info">
            <div className="info-row">
              <span className="info-label">Email Notifications:</span>
              <span className="info-value">
                {profile?.preferences?.emailNotifications ? 'Enabled' : 'Disabled'}
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">SMS Notifications:</span>
              <span className="info-value">
                {profile?.preferences?.smsNotifications ? 'Enabled' : 'Disabled'}
              </span>
            </div>
          </div>
          <Button variant="outline">Manage Preferences</Button>
        </Card>
      </div>
    </div>
  )
}

export default Profile
