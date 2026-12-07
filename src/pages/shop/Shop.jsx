
import React from "react";
import { Link } from "react-router-dom";
import products from "../../data/products";
import "./Shop.css";

function Shop() {
  return (
    <div className="shop-page">

      {/* Shop Heading */}
      <div className="shop-header text-center">
        <h2>Explore Our Shop</h2>
        <p>Discover your perfect footwear with ShoeAura</p>
      </div>

      {/* Products Section */}
      <div className="container shop-container">

        <div className="row g-4 shop-products-row">

          {products.map((product) => (

            <div
              className="col-lg-3 col-md-4 col-sm-6 shop-product-column"
              key={product.id}
            >

              {/* Product Card */}
              <div className="shop-product-card">

                {/* Product Image */}
                <Link to={`/products/${product.id}`}>
                  <img
                    src={product.image || product.img}
                    alt={product.name}
                    className="shop-product-image"
                  />
                </Link>

                {/* Product Information */}
                <div className="shop-product-info">

                  {/* Product Name */}
                  <Link
                    to={`/products/${product.id}`}
                    className="shop-product-name-link"
                  >
                    <h4 className="shop-product-name">
                      {product.name}
                    </h4>
                  </Link>

                  {/* Category */}
                  <p className="shop-product-category">
                    {product.category || "Footwear"}
                  </p>

                  {/* Rating */}
                  <p className="shop-product-rating">
                    ⭐ {product.rating || 4.5}/5
                  </p>

                  {/* Price */}
                  <h5 className="shop-product-price">
                    ₹{Number(product.price).toLocaleString("en-IN")}
                  </h5>

                  {/* View Product Button */}
                  <Link
                    to={`/products/${product.id}`}
                    className="shop-view-product-btn"
                  >
                    View Product
                  </Link>

                </div>
              </div>

            </div>

          ))}

        </div>

        {/* Empty Products */}
        {products.length === 0 && (
          <div className="text-center py-5">
            <h3>No Products Available</h3>
            <p>Please check back later.</p>
          </div>
        )}

      </div>

    </div>
  );
}

export default Shop;
