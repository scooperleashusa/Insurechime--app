import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@hooks/useAuth'
import Button from '@components/common/Button'
import Card from '@components/common/Card'
import { ROUTES } from '@constants/routes'
import './Home.css'

const Home: React.FC = () => {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Protect What Matters Most</h1>
          <p>Comprehensive insurance coverage for your peace of mind</p>
          <div className="hero-actions">
            {isAuthenticated ? (
              <Button size="large" onClick={() => navigate(ROUTES.DASHBOARD)}>
                Go to Dashboard
              </Button>
            ) : (
              <>
                <Button size="large" onClick={() => navigate(ROUTES.QUOTES)}>
                  Get a Quote
                </Button>
                <Button size="large" variant="outline" onClick={() => navigate(ROUTES.REGISTER)}>
                  Sign Up Free
                </Button>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="features-section">
        <h2>Why Choose InsureChime?</h2>
        <div className="features-grid">
          <Card>
            <h3>🛡️ Comprehensive Coverage</h3>
            <p>From auto to home, life to health - we've got you covered</p>
          </Card>
          <Card>
            <h3>💰 Best Rates</h3>
            <p>Compare quotes and find the perfect plan for your budget</p>
          </Card>
          <Card>
            <h3>⚡ Fast Claims</h3>
            <p>File and track claims online with quick processing</p>
          </Card>
          <Card>
            <h3>🤝 24/7 Support</h3>
            <p>Our team is always here to help you when you need it</p>
          </Card>
        </div>
      </section>

      <section className="products-section">
        <h2>Our Products</h2>
        <div className="products-grid">
          <Card hoverable>
            <h3>Auto Insurance</h3>
            <p>Protect your vehicle with comprehensive coverage options</p>
            <Link to="/products/auto">Learn More →</Link>
          </Card>
          <Card hoverable>
            <h3>Home Insurance</h3>
            <p>Safeguard your home and belongings</p>
            <Link to="/products/home">Learn More →</Link>
          </Card>
          <Card hoverable>
            <h3>Life Insurance</h3>
            <p>Secure your family's financial future</p>
            <Link to="/products/life">Learn More →</Link>
          </Card>
          <Card hoverable>
            <h3>Health Insurance</h3>
            <p>Comprehensive health coverage for you and your family</p>
            <Link to="/products/health">Learn More →</Link>
          </Card>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Get Started?</h2>
        <p>Get a free quote in minutes and start protecting what matters most</p>
        <Button size="large" onClick={() => navigate(ROUTES.QUOTES)}>
          Get Your Free Quote
        </Button>
      </section>
    </div>
  )
}

export default Home
