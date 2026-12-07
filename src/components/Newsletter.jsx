
import React, { useState } from "react";
import "./Newsletter.css";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    setMessage("Thank you for subscribing to ShoeAura! ❤️");
    setEmail("");
  };

  return (
    <section className="newsletter-section">
      <div className="container text-center">

        <div className="newsletter-content">

          <h2>📩 Subscribe to Our Newsletter</h2>

          <p>
            Get exclusive offers, latest collections and special discounts
            directly in your inbox!
          </p>

          <form onSubmit={handleSubscribe} className="newsletter-form">

            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button type="submit">
              Subscribe
            </button>

          </form>

          {message && (
            <p className="newsletter-message">
              {message}
            </p>
          )}

          <small>
            Join ShoeAura and never miss an exciting offer!
          </small>

        </div>

      </div>
    </section>
  );
}

export default Newsletter;
