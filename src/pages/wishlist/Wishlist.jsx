
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Wishlist() {

  const getWishlist = () => {
    try {
      return JSON.parse(
        localStorage.getItem("wishlist")
      ) || [];
    } catch {
      return [];
    }
  };

  const getCart = () => {
    try {
      return JSON.parse(
        localStorage.getItem("cart")
      ) || [];
    } catch {
      return [];
    }
  };

  const [wishlist, setWishlist] = useState(getWishlist);
  const [cart, setCart] = useState(getCart);

  // Update Wishlist
  const updateWishlist = (updatedWishlist) => {
    setWishlist(updatedWishlist);

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updatedWishlist)
    );

    window.dispatchEvent(
      new Event("shoeAuraWishlistChanged")
    );
  };

  // Listen for changes
  useEffect(() => {

    const refreshWishlist = () => {
      setWishlist(getWishlist());
    };

    const refreshCart = () => {
      setCart(getCart());
    };

    window.addEventListener(
      "shoeAuraWishlistChanged",
      refreshWishlist
    );

    window.addEventListener(
      "shoeAuraCartChanged",
      refreshCart
    );

    return () => {
      window.removeEventListener(
        "shoeAuraWishlistChanged",
        refreshWishlist
      );

      window.removeEventListener(
        "shoeAuraCartChanged",
        refreshCart
      );
    };

  }, []);

  // Remove from Wishlist
  const removeWishlist = (id) => {

    const updatedWishlist = wishlist.filter(
      item => String(item.id) !== String(id)
    );

    updateWishlist(updatedWishlist);
  };

  // Add to Cart
  const addToCart = (product) => {

    const currentCart = getCart();

    const existingProduct = currentCart.find(
      item => String(item.id) === String(product.id)
    );

    let updatedCart;

    if (existingProduct) {
      updatedCart = currentCart.map(item =>
        String(item.id) === String(product.id)
          ? {
              ...item,
              quantity: Number(item.quantity || 1) + 1
            }
          : item
      );
    } else {
      updatedCart = [
        ...currentCart,
        {
          ...product,
          quantity: 1
        }
      ];
    }

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    window.dispatchEvent(
      new Event("shoeAuraCartChanged")
    );

    alert(product.name + " added to Cart successfully!");
  };

  return (
    <div className="container py-5">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2 className="fw-bold">
          ❤️ My Wishlist ({wishlist.length})
        </h2>

        <Link to="/products" className="btn btn-dark">
          Continue Shopping
        </Link>

      </div>

      {wishlist.length === 0 ? (

        <div className="text-center py-5">

          <h1 style={{ fontSize: "65px" }}>♡</h1>

          <h3 className="fw-bold">
            Your Wishlist is Empty!
          </h3>

          <p className="text-muted">
            Save your favourite footwear here.
          </p>

          <Link
            to="/products"
            className="btn btn-dark mt-3 px-4"
          >
            Explore Products
          </Link>

        </div>

      ) : (

        <div className="row g-4">

          {wishlist.map((product) => (

            <div
              className="col-lg-3 col-md-6 col-sm-6"
              key={product.id}
            >

              <div className="card h-100 shadow-sm border-0">

                <img
                  src={product.image}
                  alt={product.name}
                  className="card-img-top"
                  style={{
                    height: "230px",
                    objectFit: "cover"
                  }}
                />

                <div className="card-body text-center">

                  <h5 className="fw-bold">
                    {product.name}
                  </h5>

                  <h5 className="text-danger fw-bold">
                    ₹{Number(product.price).toLocaleString("en-IN")}
                  </h5>

                  <button
                    className="btn btn-dark w-100 mb-2"
                    onClick={() => addToCart(product)}
                  >
                    🛒 Add to Cart
                  </button>

                  <button
                    className="btn btn-outline-danger w-100"
                    onClick={() => removeWishlist(product.id)}
                  >
                    ♥ Remove from Wishlist
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Wishlist;
