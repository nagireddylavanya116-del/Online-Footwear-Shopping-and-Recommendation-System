
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setMessage("");

    // Get registered customers
    const users = JSON.parse(
      localStorage.getItem("shoeAuraUsers") || "[]"
    );

    // Check email and password
    const user = users.find(
      (item) =>
        item.email?.toLowerCase() === email.trim().toLowerCase() &&
        item.password === password
    );

    if (!user) {
      setMessage("Invalid email or password!");
      return;
    }

    // Save logged-in customer
    const loggedInUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone || ""
    };

    localStorage.setItem(
      "shoeAuraLoggedInUser",
      JSON.stringify(loggedInUser)
    );

    // Update Navbar
    window.dispatchEvent(
      new Event("shoeAuraAuthChanged")
    );

    setMessage("Login Successful! Welcome to ShoeAura.");

    // Go to Home page
    setTimeout(() => {
      navigate("/");
    }, 1000);
  };

  return (
    <div className="container py-5">
      <div className="row mb-4">
        <div className="col-12">
          <h1 className="fw-bold">Login</h1>
          <p className="text-secondary">
            Welcome back to ShoeAura!
          </p>
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-7">

          <form onSubmit={handleLogin}>

            <div className="mb-4">
              <label className="form-label fw-bold">
                Email Address
              </label>

              <input
                type="email"
                className="form-control form-control-lg"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-bold">
                Password
              </label>

              <div className="input-group">
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-control form-control-lg"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {message && (
              <div className="alert alert-info">
                {message}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-dark btn-lg w-100"
            >
              Login
            </button>

          </form>

          <div className="text-center mt-4">
            <p>Don't have an account?</p>

            <Link
              to="/register"
              className="text-danger fw-bold text-decoration-none"
            >
              Create New Account / Register Now
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;
