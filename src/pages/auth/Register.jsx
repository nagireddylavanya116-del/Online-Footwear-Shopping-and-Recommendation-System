
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  // Register Function
  const handleRegister = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Check empty fields
    if (
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill all fields.");
      return;
    }

    // Check phone number
    if (!/^\d{10}$/.test(phone.trim())) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    // Check password length
    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    // Check password match
    if (password !== confirmPassword) {
      setError("Password and Confirm Password do not match.");
      return;
    }

    // Get existing users
    let users = [];

    try {
      users = JSON.parse(
        localStorage.getItem("shoeAuraUsers") || "[]"
      );

      if (!Array.isArray(users)) {
        setError("User data is invalid. Please try again.");
        return;
      }
    } catch {
      setError("Unable to read user data. Please try again.");
      return;
    }

    // Check duplicate email
    const existingUser = users.find(
      (user) =>
        user.email?.toLowerCase() ===
        email.trim().toLowerCase()
    );

    if (existingUser) {
      setError("Email already registered. Please login.");
      return;
    }

    // Create new user
    const newUser = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      password: password,
    };

    // Add new user to users array
    const updatedUsers = [...users, newUser];

    // Save users in localStorage
    try {
      localStorage.setItem(
        "shoeAuraUsers",
        JSON.stringify(updatedUsers)
      );
    } catch {
      setError("Unable to save account. Please try again.");
      return;
    }

    setSuccess("Registration successful! Redirecting to Login...");

    // Clear form
    setName("");
    setEmail("");
    setPhone("");
    setPassword("");
    setConfirmPassword("");

    // Go to Login page
    setTimeout(() => {
      navigate("/login");
    }, 1200);
  };

  return (
    <div className="register-page">

      <div className="register-container">

        {/* Heading */}
        <div className="register-heading">
          <h1>Create Account</h1>
          <p>Join ShoeAura and discover your style!</p>
        </div>

        {/* Register Form */}
        <div className="register-form-container">

          <form onSubmit={handleRegister}>

            {/* Full Name */}
            <div className="register-input-group">
              <label>Full Name</label>

              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            {/* Email */}
            <div className="register-input-group">
              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Phone */}
            <div className="register-input-group">
              <label>Phone Number</label>

              <input
                type="tel"
                placeholder="Enter 10 digit phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                maxLength={10}
                required
              />
            </div>

            {/* Password */}
            <div className="register-input-group">
              <label>Password</label>

              <div className="register-password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="register-show-password"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="register-input-group">
              <label>Confirm Password</label>

              <div className="register-password-wrapper">
                <input
                  type={
                    showConfirmPassword ? "text" : "password"
                  }
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
                  required
                />

                <button
                  type="button"
                  className="register-show-password"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="register-error">
                {error}
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="register-success">
                {success}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="register-submit-btn"
            >
              Create Account
            </button>

            {/* Login Link */}
            <p className="register-login-text">
              Already have an account?{" "}
              <Link to="/login">
                Login Now
              </Link>
            </p>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Register;
