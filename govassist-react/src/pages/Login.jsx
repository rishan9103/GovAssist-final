import { Link } from 'react-router-dom'

function Login() {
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

          <form>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email address"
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
                placeholder="Enter your password"
                required
              />
            </div>

            <div className="login-options">
              <label>
                <input type="checkbox" />
                Remember me
              </label>
            </div>

            <button type="submit" className="login-btn">
              Sign In
              <span>→</span>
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
