
import React, { useState } from "react";
import { Link } from "react-router-dom";

function Checkout() {

  const [cart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  const [payment, setPayment] = useState("Cash on Delivery");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: ""
  });

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  const total = cart.reduce(
    (sum, item) =>
      sum + Number(item.price) * (item.quantity || 1),
    0
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const newOrderId = "SA" + Date.now();

    const order = {
      orderId: newOrderId,
      customer: form,
      products: cart,
      paymentMethod: payment,
      total: total,
      orderDate: new Date().toLocaleString()
    };

    // Save demo order in localStorage
    const previousOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    localStorage.setItem(
      "orders",
      JSON.stringify([...previousOrders, order])
    );

    localStorage.removeItem("cart");

    setOrderId(newOrderId);
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="container text-center py-5">

        <div className="card shadow p-5">

          <h1 className="text-success">
            <i className="bi bi-check-circle-fill"></i>
          </h1>

          <h2 className="fw-bold text-success">
            Order Placed Successfully!
          </h2>

          <p className="mt-3">
            Thank you for shopping with ShoeAura.
          </p>

          <h5>Order ID: {orderId}</h5>

          <p>Payment Method: {payment}</p>

          <h4>
            Total Amount: ₹{total.toLocaleString("en-IN")}
          </h4>

          <Link to="/" className="btn btn-dark mt-3">
            Continue Shopping
          </Link>

        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container text-center py-5">
        <h2>Your cart is empty!</h2>
        <Link to="/products" className="btn btn-dark mt-3">
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5">

      <h2 className="fw-bold mb-4">
        Checkout Details
      </h2>

      <div className="row g-4">

        {/* Customer Details */}

        <div className="col-lg-7">

          <div className="card shadow-sm p-4">

            <h4 className="fw-bold mb-4">
              <i className="bi bi-person-fill me-2"></i>
              Customer Information
            </h4>

            <form onSubmit={handleSubmit}>

              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="name"
                className="form-control mb-3"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <label className="form-label">Email Address</label>
              <input
                type="email"
                name="email"
                className="form-control mb-3"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
              />

              <label className="form-label">Mobile Number</label>
              <input
                type="tel"
                name="phone"
                className="form-control mb-3"
                placeholder="10-digit mobile number"
                pattern="[6-9][0-9]{9}"
                value={form.phone}
                onChange={handleChange}
                required
              />

              <hr />

              <h4 className="fw-bold mb-3">
                <i className="bi bi-geo-alt-fill me-2"></i>
                Delivery Address
              </h4>

              <label className="form-label">Full Address</label>
              <textarea
                name="address"
                className="form-control mb-3"
                placeholder="House number, street, area"
                rows="3"
                value={form.address}
                onChange={handleChange}
                required
              />

              <label className="form-label">City</label>
              <input
                type="text"
                name="city"
                className="form-control mb-3"
                placeholder="Enter city"
                value={form.city}
                onChange={handleChange}
                required
              />

              <label className="form-label">State</label>
              <input
                type="text"
                name="state"
                className="form-control mb-3"
                placeholder="Enter state"
                value={form.state}
                onChange={handleChange}
                required
              />

              <label className="form-label">PIN Code</label>
              <input
                type="text"
                name="pincode"
                className="form-control mb-3"
                placeholder="6-digit PIN code"
                pattern="[0-9]{6}"
                value={form.pincode}
                onChange={handleChange}
                required
              />

              <hr />

              {/* Payment Method */}

              <h4 className="fw-bold mb-3">
                <i className="bi bi-credit-card me-2"></i>
                Payment Method
              </h4>

              <div className="form-check mb-2">
                <input
                  type="radio"
                  className="form-check-input"
                  name="payment"
                  id="cod"
                  value="Cash on Delivery"
                  checked={payment === "Cash on Delivery"}
                  onChange={(e) => setPayment(e.target.value)}
                />
                <label className="form-check-label" htmlFor="cod">
                  Cash on Delivery
                </label>
              </div>

              <div className="form-check mb-4">
                <input
                  type="radio"
                  className="form-check-input"
                  name="payment"
                  id="upi"
                  value="UPI (Demo)"
                  checked={payment === "UPI (Demo)"}
                  onChange={(e) => setPayment(e.target.value)}
                />
                <label className="form-check-label" htmlFor="upi">
                  UPI (Demo)
                </label>
              </div>

              <button
                type="submit"
                className="btn btn-dark btn-lg w-100"
              >
                Place Order
              </button>

            </form>

          </div>
        </div>

        {/* Order Summary */}

        <div className="col-lg-5">

          <div className="card shadow-sm p-4">

            <h4 className="fw-bold mb-4">
              Order Summary
            </h4>

            {cart.map((item) => (
              <div
                key={item.id}
                className="d-flex justify-content-between mb-3"
              >
                <div>
                  <strong>{item.name}</strong>
                  <p className="text-muted mb-0">
                    Quantity: {item.quantity || 1}
                  </p>
                </div>

                <strong>
                  ₹{(
                    Number(item.price) * (item.quantity || 1)
                  ).toLocaleString("en-IN")}
                </strong>
              </div>
            ))}

            <hr />

            <div className="d-flex justify-content-between">
              <span>Subtotal</span>
              <span>₹{total.toLocaleString("en-IN")}</span>
            </div>

            <div className="d-flex justify-content-between mt-2">
              <span>Delivery</span>
              <span className="text-success">Free</span>
            </div>

            <hr />

            <div className="d-flex justify-content-between">
              <h4 className="fw-bold">Total</h4>
              <h4 className="fw-bold text-danger">
                ₹{total.toLocaleString("en-IN")}
              </h4>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Checkout;
