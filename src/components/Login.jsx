
import "./Login.css";
import loginImage from "../assets/Login.jpg";
import logo from "../assets/Logo.png";

function Login({ onLogin }) {
  const handleLogin = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    onLogin(formData.get("username"));
  };

  return (
    <div className="login-container">

      {/* Left Side Illustration */}
      <div className="login-left">
  <img
    src={loginImage}
    alt="RouteFlow Courier Delivery"
  />
</div>

      {/* Right Side Login Form */}
      <div className="login-right">

        <div className="login-form">

          <img className="brand-logo" src={logo} alt="RouteFlow" />

          <h1>Sign In</h1>
          <p className="login-subtitle">
            Sign in to stay connected.
          </p>

          <form onSubmit={handleLogin}>

            <label>UserName</label>
            <input
              type="text"
              name="username"
              placeholder="Enter your username"
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              required
            />

            <label>Select Year</label>
            <select required defaultValue="26-27">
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
