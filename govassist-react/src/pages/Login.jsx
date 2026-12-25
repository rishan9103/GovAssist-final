
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Login() {

  const navigate = useNavigate()

  // Store form values
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Update input values
  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }))
  }

  // Handle login submission
  const handleSubmit = async (event) => {
    event.preventDefault()

    setError('')
    setLoading(true)

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/v1/users/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          typeof data.detail === 'string'
            ? data.detail
            : 'Invalid email or password.'
        )
      }

      // Store JWT for the current browser session
      sessionStorage.setItem('access_token', data.access_token)

      // Navigate after successful login
      navigate('/assistant')

    } catch (err) {
      setError(err.message || 'Unable to connect to GovAssist.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">

      {/* LEFT SIDE - HERO SECTION */}

      <section className="login-hero">

        <div className="hero-brand">
          <img src="/images/logo.png" alt="GovAssist Logo" />
          <span>GovAssist</span>
        </div>

        <div className="hero-content">
          <h1>
            Welcome to
            <span>GovAssist</span>
          </h1>

          <p>
            Your trusted digital assistant for accessing
            government services and information.
          </p>
        </div>

        <div className="hero-footer">
          Smart Government Assistance
        </div>

      </section>

      {/* RIGHT SIDE - LOGIN FORM */}

      <section className="login-form-section">

        <div className="login-container">

          <div className="login-header">
            <h2>Welcome Back</h2>
            <p>Sign in to continue to your GovAssist account.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">

              <div className="password-label">
                <label htmlFor="password">Password</label>

                <Link to="/forgot-password">
                  Forgot password?
                </Link>
              </div>

              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
              />

            </div>

            {error && (
              <p className="login-error" role="alert">
                {error}
              </p>
            )}

            <div className="login-options">
              <label>
                <input type="checkbox" />
                Remember me
              </label>
            </div>

            <button
              type="submit"
              className="login-btn"
              disabled={loading}
            >
              {loading ? 'Signing In...' : 'Sign In'}
              {!loading && <span>→</span>}
            </button>

          </form>

          <div className="login-divider">
            <span>OR</span>
          </div>

          <p className="signup-text">
            Don't have an account?
            <Link to="/register"> Create Account</Link>
          </p>

          <div className="back-home">
            <Link to="/">← Back to Home</Link>
          </div>

        </div>

        <div className="login-bottom-text">
          © 2026 GovAssist. All rights reserved.
        </div>

      </section>

    </div>
  )
}

export default Login
