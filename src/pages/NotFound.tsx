import React from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '@components/common/Button'
import { ROUTES } from '@constants/routes'
import './NotFound.css'

const NotFound: React.FC = () => {
  const navigate = useNavigate()

  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you're looking for doesn't exist or has been moved.</p>
        <div className="not-found-actions">
          <Button onClick={() => navigate(ROUTES.HOME)}>Go Home</Button>
          <Button variant="outline" onClick={() => navigate(-1)}>
            Go Back
          </Button>
        </div>
      </div>
    </div>
  )
}

export default NotFound
