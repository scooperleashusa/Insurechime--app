import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@hooks/useAuth'
import { ROUTES } from '@constants/routes'
import Button from './Button'
import './Header.css'

const Header: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate(ROUTES.LOGIN)
  }

  return (
    <header className="header">
      <div className="header-container">
        <Link to={ROUTES.HOME} className="header-logo">
          <h1>InsureChime</h1>
        </Link>

        <nav className={`header-nav ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          {isAuthenticated ? (
            <>
              <Link to={ROUTES.DASHBOARD} className="nav-link">
                Dashboard
              </Link>
              <Link to={ROUTES.POLICIES} className="nav-link">
                Policies
              </Link>
              <Link to={ROUTES.CLAIMS} className="nav-link">
                Claims
              </Link>
              <Link to={ROUTES.QUOTES} className="nav-link">
                Quotes
              </Link>
              <Link to={ROUTES.PAYMENTS} className="nav-link">
                Payments
              </Link>
              <div className="user-menu">
                <Link to={ROUTES.PROFILE} className="nav-link">
                  {user?.firstName || 'Profile'}
                </Link>
                <Button variant="outline" size="small" onClick={handleLogout}>
                  Logout
                </Button>
              </div>
            </>
          ) : (
            <>
              <Link to={ROUTES.LOGIN} className="nav-link">
                Login
              </Link>
              <Button size="small" onClick={() => navigate(ROUTES.REGISTER)}>
                Sign Up
              </Button>
            </>
          )}
        </nav>

        <button
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          ☰
        </button>
      </div>
    </header>
  )
}

export default Header
