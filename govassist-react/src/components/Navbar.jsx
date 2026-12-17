import {Link} from 'react-router-dom'

function Navbar() {
  return (
    <header className="nav">
      <div className="brand">
        <img
          src="/images/logo.png"
          alt="Government building"
          className="gov-icon"
        />

        GovAssist

        <span className="divider"></span>

        <span className="tagline">
          Smart Government Assistance
        </span>
      </div>

      <nav className="links">
        <a href="#hero">Home</a>
        <a href="#services">Services</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>

      <Link to="/assistant" className="btn-primary">
        Try Assistant
      </Link>

      <Link to="/login" className="login-icon" aria-label="Login">
        <i className="user-icon"></i>
      </Link>
    </header>
  )
}

export default Navbar
