
import React, { useState } from "react";
import { Link } from "react-router-dom";
import products from "../../data/products";

function Products() {

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart")) || [];
    } catch {
      return [];
    }
  });

  const addToCart = (product) => {

    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      alert("Product already added to cart!");
      return;
    }

    const updatedCart = [...cart, product];

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    alert(product.name + " added to cart successfully!");
  };

  return (
    <div className="container py-5">

      {/* Page Heading */}
      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2 className="fw-bold">
          All Products
        </h2>

        <Link to="/cart" className="btn btn-dark">
          <i className="bi bi-cart3"></i>
          {" "}Cart ({cart.length})
        </Link>

      </div>

      {/* Product Cards */}
      <div className="row g-4">

        {products.map((product) => (

          <div
            className="col-lg-3 col-md-6 col-sm-6"
            key={product.id}
          >

            <div className="card h-100 shadow-sm border-0">

              <Link to={`/products/${product.id}`}>

                <img
                  src={product.image}
                  alt={product.name}
                  className="card-img-top"
                  style={{
                    height: "250px",
                    objectFit: "cover"
                  }}
                />

              </Link>

              <div className="card-body text-center">

                <p className="text-muted">
                  SHoeAURA COLLECTION
                </p>

                <h5 className="fw-bold">
                  {product.name}
                </h5>

                <h5 className="text-danger fw-bold">
                  ₹{product.price.toLocaleString("en-IN")}
                </h5>

                <Link
                  to={`/products/${product.id}`}
                  className="btn btn-outline-dark w-100 mb-2"
                >
                  View Product
                </Link>

                <button
                  type="button"
                  className="btn btn-dark w-100"
                  onClick={() => addToCart(product)}
                >
                  <i className="bi bi-cart-plus me-2"></i>
                  Add to Cart
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Products;
