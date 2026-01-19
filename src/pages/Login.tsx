import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '@hooks/useAuth'
import Input from '@components/common/Input'
import Button from '@components/common/Button'
import Card from '@components/common/Card'
import { ROUTES } from '@constants/routes'
import { validateEmail, validateRequired } from '@utils/validation'
import './Auth.css'

const Login: React.FC = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const { login, isLoading, error } = useAuth()
  const navigate = useNavigate()

  const validate = () => {
    const newErrors: typeof errors = {}

    if (!validateRequired(email)) {
      newErrors.email = 'Email is required'
    } else if (!validateEmail(email)) {
      newErrors.email = 'Invalid email address'
    }

    if (!validateRequired(password)) {
      newErrors.password = 'Password is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validate()) return

    try {
      await login({ email, password })
      navigate(ROUTES.DASHBOARD)
    } catch (err) {
      // Error is handled by the hook
    }
  }

  return (
    <div className="auth-page">
      <Card className="auth-card">
        <div className="auth-header">
          <h1>Welcome Back</h1>
          <p>Sign in to your InsureChime account</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <Input
            type="email"
            label="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            error={errors.email}
            fullWidth
            required
          />

          <Input
            type="password"
            label="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            error={errors.password}
            fullWidth
            required
          />

          <Link to={ROUTES.FORGOT_PASSWORD} className="forgot-password-link">
            Forgot password?
          </Link>

          {error && <div className="error-message">{error}</div>}

          <Button type="submit" fullWidth loading={isLoading}>
            Sign In
          </Button>
        </form>

        <div className="auth-footer">
          <p>
            Don't have an account?{' '}
            <Link to={ROUTES.REGISTER}>Sign up</Link>
          </p>
        </div>
      </Card>
    </div>
  )
}

export default Login
