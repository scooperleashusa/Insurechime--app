import React from 'react'
import { Link } from 'react-router-dom'
import { APP_CONFIG } from '@config/app.config'
import './Footer.css'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>InsureChime</h3>
          <p>{APP_CONFIG.DESCRIPTION}</p>
        </div>

        <div className="footer-section">
          <h4>Products</h4>
          <ul>
            <li>
              <Link to="/products/auto">Auto Insurance</Link>
            </li>
            <li>
              <Link to="/products/home">Home Insurance</Link>
            </li>
            <li>
              <Link to="/products/life">Life Insurance</Link>
            </li>
            <li>
              <Link to="/products/health">Health Insurance</Link>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Company</h4>
          <ul>
            <li>
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
            <li>
              <Link to="/careers">Careers</Link>
            </li>
            <li>
              <Link to="/blog">Blog</Link>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Support</h4>
          <ul>
            <li>
              <Link to="/faq">FAQ</Link>
            </li>
            <li>
              <Link to="/help">Help Center</Link>
            </li>
            <li>
              <a href={`mailto:${APP_CONFIG.CONTACT_EMAIL}`}>Email Us</a>
            </li>
            <li>
              <a href={`tel:${APP_CONFIG.CONTACT_PHONE}`}>Call Us</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} InsureChime. All rights reserved.</p>
        <div className="footer-links">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
