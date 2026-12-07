
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Adminlogin.css";

function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (
      email.trim().toLowerCase() === "admin@shoeaura.com" &&
      password === "Admin123"
    ) {
      localStorage.setItem(
        "shoeAuraAdmin",
        JSON.stringify({
          email: "admin@shoeaura.com",
          loggedIn: true,
        })
      );

      navigate("/admin/dashboard");
    } else {
      setError("Invalid email or password!");
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <h2>ShoeAura Admin</h2>
        <p className="admin-subtitle">Login to your admin account</p>

        <form onSubmit={handleLogin}>
          <div className="admin-form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter admin email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="admin-form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="admin-error">{error}</p>}

          <button type="submit" className="admin-login-btn">
            Login
          </button>
        </form>

        <Link to="/" className="admin-back-link">
          Back to Website
        </Link>
      </div>
    </div>
  );
}

export default AdminLogin;
