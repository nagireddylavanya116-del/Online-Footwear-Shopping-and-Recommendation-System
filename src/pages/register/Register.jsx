
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      const users = JSON.parse(
        localStorage.getItem("shoeAuraUsers") || "[]"
      );

      if (!Array.isArray(users)) {
        setError("Invalid user data. Please try again.");
        return;
      }

      const cleanEmail = email.trim().toLowerCase();

      const existingUser = users.find(
        (user) => user.email?.toLowerCase() === cleanEmail
      );

      if (existingUser) {
        setError("Email already registered. Please login.");
        return;
      }

      const newUser = {
        id: Date.now(),
        name: name.trim(),
        email: cleanEmail,
        password: password,
      };

      users.push(newUser);

      localStorage.setItem(
        "shoeAuraUsers",
        JSON.stringify(users)
      );

      alert("Registration Successful! Please Login.");

      navigate("/login");

    } catch (err) {
      console.error(err);
      setError("Registration failed. Please try again.");
    }
  };

  const styles = {
    page: {
      minHeight: "420px",
      padding: "60px 20px",
      background: "#ffffff",
    },
    container: {
      maxWidth: "720px",
      margin: "auto",
    },
    heading: {
      fontSize: "36px",
      marginBottom: "25px",
      color: "#212529",
    },
    form: {
      display: "flex",
      flexDirection: "column",
      gap: "18px",
    },
    input: {
      width: "100%",
      padding: "13px 16px",
      border: "1px solid #dddddd",
      borderRadius: "8px",
      fontSize: "17px",
      boxSizing: "border-box",
    },
    button: {
      width: "100%",
      padding: "13px",
      background: "#343a40",
      color: "#ffffff",
      border: "none",
      borderRadius: "8px",
      fontSize: "18px",
      cursor: "pointer",
    },
    error: {
      color: "red",
      margin: "0",
    },
    login: {
      textAlign: "center",
      marginTop: "20px",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        <h2 style={styles.heading}>Register</h2>

        <form onSubmit={handleRegister} style={styles.form}>

          <input
            style={styles.input}
            type="text"
            placeholder="Enter Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            style={styles.input}
            type="email"
            placeholder="Enter Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            style={styles.input}
            type="password"
            placeholder="Enter Your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <p style={styles.error}>{error}</p>
          )}

          <button type="submit" style={styles.button}>
            Register
          </button>

        </form>

        <p style={styles.login}>
          Already have an account?{" "}
          <Link to="/login">Login Now</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;
