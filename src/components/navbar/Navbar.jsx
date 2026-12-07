
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const getUser = () => {
    try {
      return JSON.parse(
        localStorage.getItem("shoeAuraLoggedInUser")
      );
    } catch {
      return null;
    }
  };

  const getCount = (key) => {
    try {
      const items = JSON.parse(
        localStorage.getItem(key) || "[]"
      );

      if (!Array.isArray(items)) return 0;

      if (key === "cart") {
        return items.reduce(
          (total, item) =>
            total + Number(item.quantity || 1),
          0
        );
      }

      return items.length;
    } catch {
      return 0;
    }
  };

  const [user, setUser] = useState(getUser);
  const [wishlistCount, setWishlistCount] = useState(
    () => getCount("wishlist")
  );
  const [cartCount, setCartCount] = useState(
    () => getCount("cart")
  );

  const [searchText, setSearchText] = useState("");

  // Update Navbar
  useEffect(() => {
    const updateNavbar = () => {
      setUser(getUser());
      setWishlistCount(getCount("wishlist"));
      setCartCount(getCount("cart"));
    };

    window.addEventListener("shoeAuraAuthChanged", updateNavbar);
    window.addEventListener("shoeAuraCartChanged", updateNavbar);
    window.addEventListener("shoeAuraWishlistChanged", updateNavbar);
    window.addEventListener("storage", updateNavbar);

    return () => {
      window.removeEventListener("shoeAuraAuthChanged", updateNavbar);
      window.removeEventListener("shoeAuraCartChanged", updateNavbar);
      window.removeEventListener("shoeAuraWishlistChanged", updateNavbar);
      window.removeEventListener("storage", updateNavbar);
    };
  }, []);

  // Search Products
  const handleSearch = (e) => {
    e.preventDefault();

    const query = searchText.trim();

    if (!query) return;

    navigate(`/products?search=${encodeURIComponent(query)}`);
    setSearchText("");
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("shoeAuraLoggedInUser");
    setUser(null);

    window.dispatchEvent(
      new Event("shoeAuraAuthChanged")
    );

    alert("Logout Successful!");
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shoe-navbar">
      <div className="container-fluid px-4">

        {/* Logo */}
        <Link className="navbar-brand shoe-logo" to="/">
          ShoeAura
        </Link>

        {/* Mobile Menu */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#shoeNavbar"
          aria-controls="shoeNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="shoeNavbar">

          {/* Navigation Links */}
          <ul className="navbar-nav mx-auto align-items-center">

            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/products">Products</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/shop">Shop</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/custom-footwear">
                Custom Footwear
              </Link>
            </li>

          </ul>

          {/* Professional Search Bar */}
          <form
            className="shoe-search-form"
            onSubmit={handleSearch}
          >
            <input
              type="search"
              className="shoe-search-input"
              placeholder="Search shoes, sneakers..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              aria-label="Search products"
            />

            <button
              type="submit"
              className="shoe-search-button"
              aria-label="Search"
            >
              <i className="bi bi-search"></i>
            </button>
          </form>

          {/* Wishlist */}
          <Link
            className="nav-link count-link"
            to="/wishlist"
          >
            ❤️ Wishlist
            <span className="navbar-count">{wishlistCount}</span>
          </Link>

          {/* Cart */}
          <Link
            className="nav-link count-link"
            to="/cart"
          >
            🛒 Cart
            <span className="navbar-count">{cartCount}</span>
          </Link>

          {/* Account */}
          <Link
            className="nav-link account-link"
            to="/account"
          >
            👤 {user?.name || "My Account"}
          </Link>


        </div>
      </div>
    </nav>
  );
}

export default Navbar;
