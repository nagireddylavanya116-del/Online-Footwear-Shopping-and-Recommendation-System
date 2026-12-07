import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import products from "../../../data/products";
import "./productDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find(
    (item) => String(item.id) === String(id)
  );

  const [quantity, setQuantity] = useState(1);
  const [wishlist, setWishlist] = useState([]);

  // Load Wishlist
  useEffect(() => {
    const savedWishlist = JSON.parse(
      localStorage.getItem("wishlist") || "[]"
    );
    setWishlist(savedWishlist);
  }, []);

  const isWishlisted = wishlist.some(
    (item) => String(item.id) === String(product?.id)
  );

  // Add or Remove Wishlist
  const handleAddToWishlist = () => {
    if (!product) return;

    let updatedWishlist;

    if (isWishlisted) {
      updatedWishlist = wishlist.filter(
        (item) => String(item.id) !== String(product.id)
      );
      alert("Product removed from Wishlist!");
    } else {
      updatedWishlist = [...wishlist, product];
      alert("Product added to Wishlist!");
    }

    setWishlist(updatedWishlist);
    localStorage.setItem(
      "wishlist",
      JSON.stringify(updatedWishlist)
    );
  };

  // Quantity
  const increaseQuantity = () => {
    setQuantity((previous) => previous + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((previous) => Math.max(1, previous - 1));
  };

  // Add to Cart
  const handleAddToCart = () => {
    if (!product) return;

    const savedCart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const existingProduct = savedCart.find(
      (item) => String(item.id) === String(product.id)
    );

    let updatedCart;

    if (existingProduct) {
      updatedCart = savedCart.map((item) =>
        String(item.id) === String(product.id)
          ? {
              ...item,
              quantity:
                (Number(item.quantity) || 1) + quantity,
            }
          : item
      );
    } else {
      updatedCart = [
        ...savedCart,
        {
          ...product,
          quantity: quantity,
        },
      ];
    }

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    alert("Product added to Cart successfully!");
  };

  // Buy Now
  const handleBuyNow = () => {
    handleAddToCart();
    navigate("/cart");
  };

  // Product Not Found
  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found!</h2>
        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="product-details-page">
      <div className="container">

        {/* Breadcrumb */}
        <div className="product-breadcrumb">
          <Link to="/">Home</Link>
          <span> / </span>
          <Link to="/products">Products</Link>
          <span> / </span>
          <span>{product.name}</span>
        </div>

        <div className="product-details">

          {/* Product Image */}
          <div className="product-details-image">
            <img
              src={product.image}
              alt={product.name}
            />
          </div>

          {/* Product Information */}
          <div className="product-details-info">

            <h5 className="product-brand">
              SHOE AURA COLLECTION
            </h5>

            <h1>{product.name}</h1>

            {/* Rating */}
            <div className="product-rating">
              ⭐ {product.rating || "4.8/5"}
              <span>
                ({product.reviews || 125} Customer Reviews)
              </span>
            </div>

            {/* Price */}
            <h2 className="product-details-price">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </h2>

            {/* Category */}
            <p className="product-details-category">
              Category: {product.category || "Footwear"}
            </p>

            {/* Description */}
            <p className="product-details-description">
              {product.description ||
                "Experience style, comfort and confidence with ShoeAura footwear. Perfect for your everyday activities and special occasions."}
            </p>

            {/* Quantity */}
            <div className="product-quantity">
              <span>Quantity:</span>

              <button onClick={decreaseQuantity}>
                -
              </button>

              <span className="quantity-number">
                {quantity}
              </span>

              <button onClick={increaseQuantity}>
                +
              </button>
            </div>

            {/* Action Buttons */}
            <div className="product-details-buttons">

              <button
                className="add-cart-btn"
                onClick={handleAddToCart}
              >
                Add to Cart
              </button>

              <button
                className={`details-wishlist-btn ${
                  isWishlisted ? "wishlisted" : ""
                }`}
                onClick={handleAddToWishlist}
              >
                {isWishlisted
                  ? "❤️ Wishlisted"
                  : "♡ Wishlist"}
              </button>

            </div>

            {/* Buy Now */}
            <button
              className="buy-now-btn"
              onClick={handleBuyNow}
            >
              Buy Now
            </button>

            {/* Back to Products */}
            <div className="back-products">
              <Link to="/products">
                ← Back to Products
              </Link>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
