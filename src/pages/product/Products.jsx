import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getProducts,
  PRODUCT_UPDATE_EVENT,
} from "../../utils/productStorage";
import "./Products.css";

function Products() {
  const [products, setProducts] = useState(() => getProducts());

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [rating, setRating] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  // Reload products when Admin changes them
  useEffect(() => {
    const refreshProducts = () => {
      setProducts(getProducts());
    };

    window.addEventListener(
      PRODUCT_UPDATE_EVENT,
      refreshProducts
    );

    window.addEventListener("storage", refreshProducts);

    return () => {
      window.removeEventListener(
        PRODUCT_UPDATE_EVENT,
        refreshProducts
      );

      window.removeEventListener("storage", refreshProducts);
    };
  }, []);

  // Dynamic Categories
  const categories = [
    "All",
    ...new Set(
      products
        .map((product) => product.category)
        .filter(Boolean)
    ),
  ];

  // Filter and Sort Products
  const filteredProducts = products
    .filter((product) => {
      const productName = String(
        product.name || ""
      ).toLowerCase();

      const matchesSearch = productName.includes(
        search.toLowerCase()
      );

      const matchesCategory =
        category === "All" ||
        product.category === category;

      const matchesRating =
        rating === "All" ||
        Number(product.rating || 0) >= Number(rating);

      const matchesMinPrice =
        minPrice === "" ||
        Number(product.price) >= Number(minPrice);

      const matchesMaxPrice =
        maxPrice === "" ||
        Number(product.price) <= Number(maxPrice);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesRating &&
        matchesMinPrice &&
        matchesMaxPrice
      );
    })
    .sort((a, b) => {
      if (sort === "low-high") {
        return Number(a.price) - Number(b.price);
      }

      if (sort === "high-low") {
        return Number(b.price) - Number(a.price);
      }

      if (sort === "rating") {
        return (
          Number(b.rating || 0) -
          Number(a.rating || 0)
        );
      }

      return 0;
    });

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setSort("default");
    setRating("All");
    setMinPrice("");
    setMaxPrice("");
  };

  return (
    <div className="container-fluid products-page py-5">
      {/* Page Heading */}
      <div className="text-center products-header mb-5">
        <h2 className="products-heading">
          Our Footwear Collection
        </h2>

        <p className="text-muted">
          Find your perfect style with ShoeAura
        </p>
      </div>

      <div className="container">
        <div className="products-layout">
          {/* LEFT FILTER SIDEBAR */}
          <aside className="filter-section">
            <h4 className="filter-title">
              <i className="bi bi-funnel-fill"></i>{" "}
              Filter Products
            </h4>

            <hr />

            <div className="filter-group">
              <label className="filter-label">
                Search Products
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Search shoes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <label className="filter-label">
                Select Category
              </label>

              <select
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">
                Sort Products
              </label>

              <select
                className="form-select"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="default">
                  Default Sorting
                </option>

                <option value="low-high">
                  Price: Low to High
                </option>

                <option value="high-low">
                  Price: High to Low
                </option>

                <option value="rating">
                  Top Rated
                </option>
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">
                Minimum Price (₹)
              </label>

              <input
                type="number"
                min="0"
                className="form-control"
                placeholder="Minimum price"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <label className="filter-label">
                Maximum Price (₹)
              </label>

              <input
                type="number"
                min="0"
                className="form-control"
                placeholder="Maximum price"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <label className="filter-label">
                Customer Rating
              </label>

              <select
                className="form-select"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
              >
                <option value="All">All Ratings</option>
                <option value="4">4 Stars & Above</option>
                <option value="4.5">4.5 Stars & Above</option>
              </select>
            </div>

            <button
              type="button"
              className="clear-filter-btn"
              onClick={clearFilters}
            >
              Clear All Filters
            </button>
          </aside>

          {/* RIGHT PRODUCTS SECTION */}
          <main className="products-content">
            <div className="products-topbar">
              <h4>Our Products</h4>

              <span className="product-count">
                {filteredProducts.length} Products Found
              </span>
            </div>

            <div className="row g-4">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <div
                    className="col-lg-4 col-md-6 col-sm-6"
                    key={product.id}
                  >
                    <div className="product-card h-100">
                      <Link to={`/products/${product.id}`}>
                        <img
                          src={product.image || product.img}
                          alt={product.name}
                          className="product-image"
                        />
                      </Link>

                      <div className="product-info p-3">
                        <Link
                          to={`/products/${product.id}`}
                          className="product-name-link"
                        >
                          <h5 className="product-name">
                            {product.name}
                          </h5>
                        </Link>

                        <p className="product-rating">
                          ⭐ {product.rating || 4.5}
                          <span>
                            ({product.reviews || 0} reviews)
                          </span>
                        </p>

                        <p className="product-category">
                          {product.category || "Footwear"}
                        </p>

                        <h5 className="product-price">
                          ₹
                          {Number(product.price).toLocaleString(
                            "en-IN"
                          )}
                        </h5>

                        <Link
                          to={`/products/${product.id}`}
                          className="view-details-btn"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-12 text-center py-5">
                  <i className="bi bi-search no-product-icon"></i>

                  <h3>No Products Found!</h3>

                  <p className="text-muted">
                    Try another search or change your filters.
                  </p>

                  <button
                    type="button"
                    className="clear-filter-btn"
                    onClick={clearFilters}
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default Products;