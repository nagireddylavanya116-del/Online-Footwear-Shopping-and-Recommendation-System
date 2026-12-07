
import React from "react";
import { Link } from "react-router-dom";

import products from "../../data/products";
import CarouselBanner from "../../components/hero/CarouselBanner";
import FlashSales from "../../components/FlashSales";
import Newsletter from "../../components/Newsletter";

import "./Home.css";

function ProductCard({ product }) {
  return (
    <div className="col-lg-3 col-md-6 col-sm-6 mb-4">
      <div className="home-product-card h-100">

        <Link to={`/products/${product.id}`}>
          <img
            src={product.image || product.img}
            alt={product.name}
            className="home-product-image"
          />
        </Link>

        <div className="p-3">
          <Link
            to={`/products/${product.id}`}
            className="text-decoration-none text-dark"
          >
            <h5 className="fw-bold">{product.name}</h5>
          </Link>

          <p className="home-rating">
            ⭐ {product.rating || 4.5} ({product.reviews || 0} reviews)
          </p>

          <h5 className="text-danger fw-bold">
            ₹{product.price}
          </h5>

          <Link
            to={`/products/${product.id}`}
            className="btn btn-dark w-100"
          >
            View Details
          </Link>
        </div>

      </div>
    </div>
  );
}

function Home() {
  const featuredProducts = products.slice(0, 4);
  const trendingProducts = products.slice(4, 8);

  return (
    <div className="home-page">

      <CarouselBanner />

      <FlashSales />

      {/* Featured Products */}
      <section className="container py-5">
        <h2 className="text-center fw-bold mb-2">
          Featured Products
        </h2>

        <p className="text-center text-muted mb-4">
          Discover our best-selling footwear collection
        </p>

        <div className="row">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Trending Products */}
      <section className="container py-5">
        <h2 className="text-center fw-bold mb-2">
          Trending Products
        </h2>

        <p className="text-center text-muted mb-4">
          Explore our latest trending footwear styles
        </p>

        <div className="row">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* View All Products */}
      <section className="text-center py-4">
        <Link
          to="/products"
          className="btn btn-danger btn-lg px-5"
        >
          View All Products
        </Link>
      </section>

      {/* Newsletter */}
      <Newsletter />

    </div>
  );
}

export default Home;
