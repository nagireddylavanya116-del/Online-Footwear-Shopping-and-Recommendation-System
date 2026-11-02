import { useState } from "react";
import "./CustomFootwear.css";

function CustomFootwear() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    shoeType: "Sneakers",
    size: "8",
    color: "Black",
    material: "Leather",
    budget: "",
    details: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setMessage(
      `Thank you, ${formData.name}! Your custom footwear request has been submitted.`
    );

    console.log("Custom Footwear Request:", formData);
  };

  return (
    <div className="custom-footwear-page">
      <section className="custom-hero">
        <div className="custom-hero-content">
          <span className="custom-tag">DESIGNED FOR YOU</span>

          <h1>Create Your Own Shoes</h1>

          <p>
            Your style, your colors, your comfort. Design your perfect
            footwear with ShoeAura.
          </p>

          <a href="#custom-form" className="custom-hero-button">
            Start Designing
          </a>
        </div>
      </section>

      <section className="custom-intro">
        <h2>Make It Uniquely Yours</h2>

        <p>
          Choose your favorite footwear style, size, color, and material.
          Tell us your ideas and create a design that matches your personality.
        </p>
      </section>

      <section className="custom-form-section" id="custom-form">
        <div className="custom-form-heading">
          <h2>Customize Your Footwear</h2>
          <p>Fill in the details below to submit your design request.</p>
        </div>

        <form className="custom-form" onSubmit={handleSubmit}>
          <div className="custom-form-grid">
            <div className="custom-field">
              <label htmlFor="name">Full Name *</label>

              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="custom-field">
              <label htmlFor="email">Email Address *</label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="custom-field">
              <label htmlFor="shoeType">Footwear Type *</label>

              <select
                id="shoeType"
                name="shoeType"
                value={formData.shoeType}
                onChange={handleChange}
              >
                <option value="Sneakers">Sneakers</option>
                <option value="Running Shoes">Running Shoes</option>
                <option value="Formal Shoes">Formal Shoes</option>
                <option value="Sports Shoes">Sports Shoes</option>
                <option value="Casual Shoes">Casual Shoes</option>
                <option value="Boots">Boots</option>
              </select>
            </div>

            <div className="custom-field">
              <label htmlFor="size">Shoe Size *</label>

              <select
                id="size"
                name="size"
                value={formData.size}
                onChange={handleChange}
              >
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
                <option value="10">10</option>
                <option value="11">11</option>
                <option value="12">12</option>
              </select>
            </div>

            <div className="custom-field">
              <label htmlFor="color">Preferred Color *</label>

              <select
                id="color"
                name="color"
                value={formData.color}
                onChange={handleChange}
              >
                <option value="Black">Black</option>
                <option value="White">White</option>
                <option value="Red">Red</option>
                <option value="Blue">Blue</option>
                <option value="Brown">Brown</option>
                <option value="Grey">Grey</option>
                <option value="Custom Mix">Custom Color Mix</option>
              </select>
            </div>

            <div className="custom-field">
              <label htmlFor="material">Preferred Material *</label>

              <select
                id="material"
                name="material"
                value={formData.material}
                onChange={handleChange}
              >
                <option value="Leather">Leather</option>
                <option value="Canvas">Canvas</option>
                <option value="Mesh">Mesh</option>
                <option value="Synthetic">Synthetic</option>
              </select>
            </div>

            <div className="custom-field">
              <label htmlFor="budget">Budget (₹)</label>

              <input
                id="budget"
                type="number"
                name="budget"
                min="1"
                placeholder="Enter your budget"
                value={formData.budget}
                onChange={handleChange}
              />
            </div>

            <div className="custom-field custom-field-full">
              <label htmlFor="details">Design Details *</label>

              <textarea
                id="details"
                name="details"
                rows="5"
                placeholder="Describe your design, patterns, logos, or special requirements..."
                value={formData.details}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button type="submit" className="custom-submit-button">
            Submit Custom Request
          </button>

          {message && (
            <div className="custom-success-message" role="status">
              {message}
            </div>
          )}
        </form>
      </section>

      <section className="custom-benefits">
        <div>
          <span>01</span>
          <h3>Your Style</h3>
          <p>Choose a design that reflects your personality.</p>
        </div>

        <div>
          <span>02</span>
          <h3>Your Comfort</h3>
          <p>Select the shoe size and material you prefer.</p>
        </div>

        <div>
          <span>03</span>
          <h3>Your Choice</h3>
          <p>Share your ideas to create a personalized design.</p>
        </div>
      </section>
    </div>
  );
}

export default CustomFootwear;