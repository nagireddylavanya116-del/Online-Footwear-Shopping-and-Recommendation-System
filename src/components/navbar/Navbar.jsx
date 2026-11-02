import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <style>{`
        .shoe-navbar {
          width: 100%;
          background: #212529;
          color: white;
          position: relative;
          z-index: 1000;
        }

        .shoe-navbar-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 14px 5%;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .shoe-brand {
          color: white;
          font-size: 27px;
          font-weight: bold;
          text-decoration: none;
          white-space: nowrap;
        }

        .shoe-brand:hover {
          color: #ddd;
        }

        .shoe-nav-links {
          display: flex;
          align-items: center;
          gap: 25px;
        }

        .shoe-nav-links a {
          color: white;
          text-decoration: none;
          font-size: 16px;
          white-space: nowrap;
        }

        .shoe-nav-links a:hover,
        .shoe-nav-links a.active {
          color: #ffc107;
        }

        .shoe-menu-toggle {
          display: none;
          background: transparent;
          border: 1px solid #888;
          border-radius: 5px;
          color: white;
          font-size: 26px;
          width: 45px;
          height: 42px;
          cursor: pointer;
          align-items: center;
          justify-content: center;
        }

        .shoe-menu-toggle:focus-visible {
          outline: 2px solid #ffc107;
          outline-offset: 3px;
        }

        @media (max-width: 900px) {
          .shoe-navbar-container {
            flex-wrap: wrap;
          }

          .shoe-menu-toggle {
            display: flex;
          }

          .shoe-nav-links {
            display: none;
            flex-direction: column;
            align-items: stretch;
            gap: 0;
            width: 100%;
            padding-top: 12px;
          }

          .shoe-nav-links.menu-open {
            display: flex;
          }

          .shoe-nav-links a {
            display: block;
            padding: 13px 5px;
            border-top: 1px solid #41464b;
          }
        }
      `}</style>

      <header className="shoe-navbar">
        <nav className="shoe-navbar-container">
          <Link
            to="/"
            className="shoe-brand"
            onClick={closeMenu}
          >
            ShoeAura
          </Link>

          <button
            type="button"
            className="shoe-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="shoe-navigation-links"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <div
            id="shoe-navigation-links"
            className={`shoe-nav-links ${menuOpen ? "menu-open" : ""}`}
          >
            <NavLink to="/" onClick={closeMenu}>
              Home
            </NavLink>

            <NavLink to="/shop" onClick={closeMenu}>
              Products
            </NavLink>

            <NavLink to="/custom-footwear" onClick={closeMenu}>
              Custom Footwear
            </NavLink>

            <NavLink to="/wishlist" onClick={closeMenu}>
              Wishlist
            </NavLink>

            <NavLink to="/cart" onClick={closeMenu}>
              Cart
            </NavLink>

            <NavLink to="/login" onClick={closeMenu}>
              Login
            </NavLink>
          </div>
        </nav>
      </header>
    </>
  );
}

export default Navbar;