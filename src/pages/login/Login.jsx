
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Login Function
  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    // Empty field validation
    if (!email.trim() || !password) {
      setError("Please enter email and password.");
      return;
    }

    // Get registered users
    let users = [];

    try {
      users = JSON.parse(
        localStorage.getItem("shoeAuraUsers") || "[]"
      );

      if (!Array.isArray(users)) {
        setError("Invalid user data. Please register again.");
        return;
      }
    } catch {
      setError("Unable to read user data.");
      return;
    }

    // Check email and password
    const loggedInUser = users.find(
      (user) =>
        user.email?.toLowerCase() ===
          email.trim().toLowerCase() &&
        user.password === password
    );

    // Invalid login
    if (!loggedInUser) {
      setError(
        "Invalid email or password. Please register first."
      );
      return;
    }

    // Save login session
    const userSession = {
      id: loggedInUser.id,
      name: loggedInUser.name,
      email: loggedInUser.email,
      phone: loggedInUser.phone,
    };

    try {
      localStorage.setItem(
        "shoeAuraLoggedInUser",
        JSON.stringify(userSession)
      );
    } catch {
      setError("Unable to save login session.");
      return;
    }

    // Successful login
    alert("Login Successful! Welcome to ShoeAura.");

    navigate("/");
  };

  return (
    <div className="login-page container">

      <div className="login-heading">
        <h1>Login</h1>
        <p>Welcome back to ShoeAura!</p>
      </div>

      <div className="login-form-container">

        <form onSubmit={handleLogin}>

          {/* Email */}
          <div className="login-input-group">
            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              required
            />
          </div>

          {/* Password */}
          <div className="login-input-group">
            <label>Password</label>

            <div className="password-wrapper">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                required
              />

              <button
                type="button"
                className="show-password-btn"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

          {/* Login Button */}
          <button
            type="submit"
            className="login-submit-btn"
          >
            Login
          </button>

          {/* Register Link */}
          <div className="login-register-text">
            <p>
              Don't have an account?
            </p>

            <Link
              to="/register"
              className="register-link"
            >
              Create New Account / Register Now
            </Link>
          </div>

          {/* Home Link */}
          <div className="login-home-link">
            <Link to="/">
              ← Back to Home
            </Link>
          </div>

        </form>

      </div>
    </div>
  );
}

export default Login;
