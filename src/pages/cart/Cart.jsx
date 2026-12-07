
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Cart() {
  const getCart = () => {
    try {
      return JSON.parse(localStorage.getItem("cart")) || [];
    } catch {
      return [];
    }
  };

  const [cart, setCart] = useState(getCart);

  // Update Cart and Navbar
  const updateCart = (updatedCart) => {
    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    window.dispatchEvent(
      new Event("shoeAuraCartChanged")
    );
  };

  // Listen for Cart changes
  useEffect(() => {
    const refreshCart = () => {
      setCart(getCart());
    };

    window.addEventListener(
      "shoeAuraCartChanged",
      refreshCart
    );

    return () => {
      window.removeEventListener(
        "shoeAuraCartChanged",
        refreshCart
      );
    };
  }, []);

  // Increase Quantity
  const increaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      String(item.id) === String(id)
        ? {
            ...item,
            quantity: Number(item.quantity || 1) + 1
          }
        : item
    );

    updateCart(updatedCart);
  };

  // Decrease Quantity
  const decreaseQuantity = (id) => {
    const updatedCart = cart
      .map((item) =>
        String(item.id) === String(id)
          ? {
              ...item,
              quantity: Number(item.quantity || 1) - 1
            }
          : item
      )
      .filter((item) => Number(item.quantity || 0) > 0);

    updateCart(updatedCart);
  };

  // Remove Product
  const removeItem = (id) => {
    const updatedCart = cart.filter(
      (item) => String(item.id) !== String(id)
    );

    updateCart(updatedCart);
  };

  // Total Price
  const total = cart.reduce(
    (sum, item) =>
      sum + Number(item.price) * Number(item.quantity || 1),
    0
  );

  return (
    <div className="container py-5">

      <h2 className="text-center fw-bold mb-4">
        My Shopping Cart
      </h2>

      {cart.length === 0 ? (
        <div className="text-center">
          <p>Your cart is empty.</p>

          <Link to="/products" className="btn btn-dark">
            Shop Now
          </Link>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <div
              className="card mb-3 p-3"
              key={item.id}
            >
              <div className="row align-items-center">

                <div className="col-md-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="img-fluid"
                    style={{
                      maxHeight: "130px",
                      objectFit: "contain"
                    }}
                  />
                </div>

                <div className="col-md-5">
                  <h5>{item.name}</h5>
                  <p>
                    ₹{Number(item.price).toLocaleString("en-IN")}
                  </p>
                </div>

                <div className="col-md-2">

                  <button
                    className="btn btn-outline-dark btn-sm me-2"
                    onClick={() => decreaseQuantity(item.id)}
                  >
                    -
                  </button>

                  {item.quantity || 1}

                  <button
                    className="btn btn-outline-dark btn-sm ms-2"
                    onClick={() => increaseQuantity(item.id)}
                  >
                    +
                  </button>

                </div>

                <div className="col-md-2">
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>

              </div>
            </div>
          ))}

          <div className="text-end mt-4">

            <h4>
              Total: ₹{total.toLocaleString("en-IN")}
            </h4>

            <Link
              to="/checkout"
              className="btn btn-dark mt-3"
            >
              Proceed to Checkout
            </Link>

          </div>
        </>
      )}

    </div>
  );
}

export default Cart;
