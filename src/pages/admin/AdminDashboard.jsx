import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getProducts } from "../../utils/productStorage";
import "./Admin.css";

function AdminDashboard() {
  const navigate = useNavigate();
  const [authorized, setAuthorized] = useState(false);
  const [productCount, setProductCount] = useState(0);

  useEffect(() => {
    try {
      const admin = JSON.parse(
        localStorage.getItem("shoeAuraAdmin") || "null"
      );

      if (admin && admin.loggedIn === true) {
        setAuthorized(true);
        setProductCount(getProducts().length);
      } else {
        navigate("/admin", { replace: true });
      }
    } catch {
      localStorage.removeItem("shoeAuraAdmin");
      navigate("/admin", { replace: true });
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("shoeAuraAdmin");
    navigate("/admin", { replace: true });
  };

  if (!authorized) {
    return null;
  }

  const stats = [
    {
      title: "Total Products",
      value: productCount,
      icon: "👟",
    },
    {
      title: "Total Orders",
      value: "85",
      icon: "📦",
    },
    {
      title: "Total Customers",
      value: "64",
      icon: "👥",
    },
    {
      title: "Total Revenue",
      value: "₹45,000",
      icon: "💰",
    },
  ];

  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <h2>ShoeAura</h2>
        <p className="admin-sidebar-label">ADMIN PANEL</p>

        <Link to="/admin/dashboard">
          <span>📊</span> Dashboard
        </Link>

        <Link to="/admin/products">
          <span>👟</span> Manage Products
        </Link>

        <Link to="/shop">
          <span>🛍️</span> View Shop
        </Link>

        <Link to="/">
          <span>🏠</span> View Website
        </Link>

        <button type="button" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <h2>Admin Dashboard</h2>
            <p>Welcome to ShoeAura Admin Panel</p>
          </div>

          <span className="admin-profile">
            👤 Admin
          </span>
        </header>

        <h3 className="admin-section-title">
          Dashboard Overview
        </h3>

        <div className="admin-stats">
          {stats.map((item) => (
            <div className="admin-stat-card" key={item.title}>
              <div className="admin-stat-icon">
                {item.icon}
              </div>

              <h4>{item.title}</h4>
              <h2>{item.value}</h2>
            </div>
          ))}
        </div>

        <section className="admin-content">
          <h3>Quick Actions</h3>

          <div className="admin-actions">
            <Link to="/admin/products">
              Manage Products
            </Link>

            <Link to="/shop">
              View Shop
            </Link>

            <Link to="/">
              Open Website
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;