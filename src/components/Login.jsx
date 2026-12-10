import { useState } from "react";
import "./Login.css";
import logo from "../assets/Logo.png";

const CORRECT_PASSWORD = "12345";

function Login({ onLogin }) {
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const password = formData.get("password");

    if (password !== CORRECT_PASSWORD) {
      setError("Incorrect password. Please try again.");
      return;
    }

    setError("");
    onLogin(formData.get("username"));
  };

  return (
    <div className="login-container">

      {/* Left Side — Brand Panel */}
      <div className="login-left">
        <div className="login-left-content">
          <img className="brand-logo" src={logo} alt="RouteFlow" />

          <h2>Deliver Smarter,<br />Track Better</h2>
          <p className="login-tagline">
            Manage dockets, routes, loading sheets and deliveries —
            all in one place.
          </p>

          <ul className="login-features">
            <li>Real-time delivery tracking</li>
            <li>Automated loading sheets</li>
            <li>Detailed reports &amp; analytics</li>
          </ul>
        </div>
      </div>

      {/* Right Side — Login Form */}
      <div className="login-right">

        <div className="login-form">

          <span className="login-badge">Welcome back</span>
          <h1>Sign In</h1>
          <p className="login-subtitle">
            Enter your credentials to access your account.
          </p>

          <form onSubmit={handleLogin}>

            <label>UserName</label>
            <input
              type="text"
              name="username"
              placeholder="Enter your Name"
              autoComplete="off"
              required
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter 12345"
              required
            />

            <label>Select Year</label>
            <select name="year" required defaultValue="26-27">
              <option value="26-27">26-27</option>
              <option value="27-28">27-28</option>
              <option value="28-29">28-29</option>
            </select>

            <div className="login-options">
              <label className="remember">
                <input type="checkbox" />
                Remember me?
              </label>

              <a href="#forgot">Forgot Password</a>
            </div>

            {error && <p className="login-error">{error}</p>}

            <button type="submit" className="login-btn">
              Sign in
            </button>

          </form>

          <p className="signup-text">
            Don't have an account?
            <a href="#signup"> Click here to sign up.</a>
          </p>

        </div>
      </div>

    </div>
  );
}

export default Login;
