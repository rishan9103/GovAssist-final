
import { useState } from 'react';
import { Link } from 'react-router-dom';

function Register() {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Update form values when the user types
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  // Submit registration form
  const handleSubmit = async (event) => {
    event.preventDefault();

    setError('');
    setSuccess('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/v1/users/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            full_name: formData.full_name,
            email: formData.email,
            password: formData.password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        const detail = data.detail;

        throw new Error(
          typeof detail === 'string'
            ? detail
            : 'Registration failed. Please check your details.'
        );
      }

      setSuccess('Account created successfully! You can now sign in.');

      setFormData({
        full_name: '',
        email: '',
        password: '',
        confirmPassword: ''
      });

    } catch (err) {
      setError(err.message || 'Unable to connect to the server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      {/* Left blue panel */}
      <section className="register-left">

        <Link to="/" className="register-brand">
          <img src="/images/logo.png" alt="GovAssist logo" />
          <span>GovAssist</span>
        </Link>

        <div className="register-welcome">
          <h1>
            Join <span>GovAssist</span>
          </h1>

          <p>
            Your trusted digital assistant for accessing
            government services and information.
          </p>
        </div>

        <div className="register-left-footer">
          Smart Government Assistance
        </div>

      </section>

      {/* Right registration panel */}
      <section className="register-right">

        <div className="register-form-container">

          <div className="register-heading">
            <h2>Create Account</h2>
            <p>Get started with your GovAssist account.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="register-field">
              <label htmlFor="full_name">Full Name</label>
              <input
                type="text"
                id="full_name"
                name="full_name"
                placeholder="Enter your full name"
                value={formData.full_name}
                onChange={handleChange}
                minLength={2}
                maxLength={100}
                autoComplete="name"
                required
              />
            </div>

            <div className="register-field">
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

            <div className="register-field">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                minLength={8}
                maxLength={128}
                autoComplete="new-password"
                required
              />
            </div>

            <div className="register-field">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Re-enter your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
                required
              />
            </div>

            {error && (
              <p className="register-error">{error}</p>
            )}

            {success && (
              <p className="register-success">{success}</p>
            )}

            <button
              type="submit"
              className="register-submit"
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Create Account →'}
            </button>

          </form>

          <div className="register-divider">
            <span>OR</span>
          </div>

          <p className="register-login">
            Already have an account? <Link to="/login">Sign In</Link>
          </p>

          <Link to="/" className="register-back">
            ← Back to Home
          </Link>

        </div>

        <div className="register-copyright">
          © 2026 GovAssist. All rights reserved.
        </div>

      </section>

    </div>
  );
}

export default Register;
