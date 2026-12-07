
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Account.css";

const readArray = (key) => {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

function Account() {
  const navigate = useNavigate();

  const getLoggedInUser = () => {
    try {
      return JSON.parse(
        localStorage.getItem("shoeAuraLoggedInUser")
      );
    } catch {
      return null;
    }
  };

  const [user, setUser] = useState(getLoggedInUser);
  const [activeTab, setActiveTab] = useState("profile");

  const [orders, setOrders] = useState(() =>
    readArray("shoeAuraOrders")
  );

  const [wishlist, setWishlist] = useState(() =>
    readArray("wishlist")
  );

  const [addresses, setAddresses] = useState([]);
  const [editingAddress, setEditingAddress] = useState(null);

  const [profileForm, setProfileForm] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const [addressForm, setAddressForm] = useState({
    fullName: "",
    phone: "",
    pincode: "",
    address: "",
    city: "",
    state: ""
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [message, setMessage] = useState("");

  // Redirect if customer is not logged in
  useEffect(() => {
    if (!user) {
      navigate("/login", { replace: true });
    }
  }, [user, navigate]);

  // Load customer information
  useEffect(() => {
    if (!user) return;

    setProfileForm({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || user.mobile || ""
    });

    const addressKey =
      `shoeAuraAddresses_${user.email || "guest"}`;

    setAddresses(readArray(addressKey));

    const allOrders = readArray("shoeAuraOrders");

    setOrders(
      allOrders.filter(
        (order) =>
          !order.userEmail ||
          order.userEmail === user.email
      )
    );

    setWishlist(readArray("wishlist"));
  }, [user]);

  // Refresh wishlist and orders
  useEffect(() => {
    const refreshData = () => {
      setWishlist(readArray("wishlist"));

      const allOrders = readArray("shoeAuraOrders");

      setOrders(
        allOrders.filter(
          (order) =>
            !order.userEmail ||
            order.userEmail === user?.email
        )
      );
    };

    window.addEventListener("shoeAuraWishlistChanged", refreshData);
    window.addEventListener("storage", refreshData);

    return () => {
      window.removeEventListener("shoeAuraWishlistChanged", refreshData);
      window.removeEventListener("storage", refreshData);
    };
  }, [user]);

  if (!user) return null;

  const addressKey =
    `shoeAuraAddresses_${user.email || "guest"}`;

  // Profile input
  const handleProfileChange = (e) => {
    setProfileForm({
      ...profileForm,
      [e.target.name]: e.target.value
    });
  };

  // Save profile
  const saveProfile = (e) => {
    e.preventDefault();

    const updatedUser = {
      ...user,
      name: profileForm.name.trim(),
      email: profileForm.email.trim(),
      phone: profileForm.phone.trim()
    };

    if (!updatedUser.name || !updatedUser.email) {
      setMessage("Name and email are required.");
      return;
    }

    try {
      const users = readArray("shoeAuraUsers");

      const updatedUsers = users.map((item) =>
        item.email === user.email
          ? { ...item, ...updatedUser }
          : item
      );

      localStorage.setItem(
        "shoeAuraUsers",
        JSON.stringify(updatedUsers)
      );

      localStorage.setItem(
        "shoeAuraLoggedInUser",
        JSON.stringify(updatedUser)
      );

      setUser(updatedUser);

      window.dispatchEvent(
        new Event("shoeAuraAuthChanged")
      );

      setMessage("Profile updated successfully!");
    } catch {
      setMessage("Unable to update profile.");
    }
  };

  // Address input
  const handleAddressChange = (e) => {
    setAddressForm({
      ...addressForm,
      [e.target.name]: e.target.value
    });
  };

  // Save address
  const saveAddress = (e) => {
    e.preventDefault();

    const newAddress = {
      id: editingAddress || Date.now(),
      ...addressForm
    };

    const updatedAddresses = editingAddress
      ? addresses.map((item) =>
          item.id === editingAddress ? newAddress : item
        )
      : [...addresses, newAddress];

    setAddresses(updatedAddresses);

    localStorage.setItem(
      addressKey,
      JSON.stringify(updatedAddresses)
    );

    setAddressForm({
      fullName: "",
      phone: "",
      pincode: "",
      address: "",
      city: "",
      state: ""
    });

    setEditingAddress(null);
    setMessage("Address saved successfully!");
  };

  // Edit address
  const editAddress = (address) => {
    setEditingAddress(address.id);

    setAddressForm({
      fullName: address.fullName || "",
      phone: address.phone || "",
      pincode: address.pincode || "",
      address: address.address || "",
      city: address.city || "",
      state: address.state || ""
    });
  };

  // Delete address
  const deleteAddress = (id) => {
    const updatedAddresses = addresses.filter(
      (item) => item.id !== id
    );

    setAddresses(updatedAddresses);

    localStorage.setItem(
      addressKey,
      JSON.stringify(updatedAddresses)
    );
  };

  // Change password
  const handlePasswordChange = (e) => {
    setPasswordForm({
      ...passwordForm,
      [e.target.name]: e.target.value
    });
  };

  const changePassword = (e) => {
    e.preventDefault();

    const {
      currentPassword,
      newPassword,
      confirmPassword
    } = passwordForm;

    if (!currentPassword || !newPassword || !confirmPassword) {
      setMessage("Please fill all password fields.");
      return;
    }

    if (newPassword.length < 6) {
      setMessage("New password must have at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage("New passwords do not match.");
      return;
    }

    const users = readArray("shoeAuraUsers");

    const userIndex = users.findIndex(
      (item) => item.email === user.email
    );

    if (userIndex === -1) {
      setMessage("Customer account was not found.");
      return;
    }

    const storedPassword = users[userIndex].password;

    if (storedPassword !== currentPassword) {
      setMessage("Current password is incorrect.");
      return;
    }

    const updatedUsers = [...users];

    updatedUsers[userIndex] = {
      ...updatedUsers[userIndex],
      password: newPassword
    };

    localStorage.setItem(
      "shoeAuraUsers",
      JSON.stringify(updatedUsers)
    );

    setPasswordForm({
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });

    setMessage("Password changed successfully!");
  };

  // Remove wishlist item
  const removeWishlist = (id) => {
    const updatedWishlist = wishlist.filter(
      (item) => String(item.id) !== String(id)
    );

    setWishlist(updatedWishlist);

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updatedWishlist)
    );

    window.dispatchEvent(
      new Event("shoeAuraWishlistChanged")
    );
  };

  // Logout
  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmLogout) return;

    localStorage.removeItem("shoeAuraLoggedInUser");

    window.dispatchEvent(
      new Event("shoeAuraAuthChanged")
    );

    navigate("/login");
  };

  const menuItems = [
    { id: "profile", icon: "bi-person", label: "My Profile" },
    { id: "orders", icon: "bi-box-seam", label: "My Orders" },
    { id: "wishlist", icon: "bi-heart", label: "My Wishlist" },
    { id: "address", icon: "bi-geo-alt", label: "My Addresses" },
    { id: "password", icon: "bi-shield-lock", label: "Change Password" }
  ];

  return (
    <div className="account-page">

      {/* Page Heading */}
      <div className="account-heading">
        <div>
          <p className="account-breadcrumb">
            HOME / MY ACCOUNT
          </p>
          <h1>My Account</h1>
          <p>Manage your ShoeAura account and preferences.</p>
        </div>
      </div>

      <div className="account-layout">

        {/* Sidebar */}
        <aside className="account-sidebar">

          <div className="account-user-card">
            <div className="account-avatar">
              {(user.name || "U").charAt(0).toUpperCase()}
            </div>

            <h3>{user.name || "Customer"}</h3>
            <p>{user.email}</p>
            <span className="account-member-label">
              SHoEAURA MEMBER
            </span>
          </div>

          <div className="account-menu">
            <p className="account-menu-title">MY ACCOUNT</p>

            {menuItems.map((item) => (
              <button
                key={item.id}
                className={`account-menu-item ${
                  activeTab === item.id ? "active" : ""
                }`}
                onClick={() => {
                  setActiveTab(item.id);
                  setMessage("");
                }}
              >
                <i className={`bi ${item.icon}`}></i>
                <span>{item.label}</span>
                <i className="bi bi-chevron-right menu-arrow"></i>
              </button>
            ))}

            <button
              className="account-menu-item account-logout"
              onClick={handleLogout}
            >
              <i className="bi bi-box-arrow-right"></i>
              <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="account-content">

          {message && (
            <div className="account-message">
              {message}
              <button onClick={() => setMessage("")}>×</button>
            </div>
          )}

          {/* PROFILE */}
          {activeTab === "profile" && (
            <section>
              <div className="account-section-heading">
                <div>
                  <h2>Personal Information</h2>
                  <p>Manage your personal details.</p>
                </div>
                <i className="bi bi-person-circle"></i>
              </div>

              <form
                className="account-form"
                onSubmit={saveProfile}
              >
                <div className="account-form-grid">

                  <div className="account-field">
                    <label>Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={profileForm.name}
                      onChange={handleProfileChange}
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="account-field">
                    <label>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={profileForm.email}
                      onChange={handleProfileChange}
                      placeholder="Enter email"
                      required
                    />
                  </div>

                  <div className="account-field">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={profileForm.phone}
                      onChange={handleProfileChange}
                      placeholder="Enter phone number"
                    />
                  </div>

                </div>

                <button className="account-primary-btn" type="submit">
                  Save Changes
                </button>
              </form>
            </section>
          )}

          {/* ORDERS */}
          {activeTab === "orders" && (
            <section>
              <div className="account-section-heading">
                <div>
                  <h2>My Orders</h2>
                  <p>View your recent purchases and order details.</p>
                </div>
                <i className="bi bi-box-seam"></i>
              </div>

              {orders.length === 0 ? (
                <div className="account-empty">
                  <i className="bi bi-bag"></i>
                  <h3>No Orders Yet</h3>
                  <p>Your orders will appear here after you make a purchase.</p>
                  <Link to="/products" className="account-primary-btn">
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <div className="account-orders-list">
                  {orders.map((order, index) => (
                    <div className="account-order-card" key={order.id || index}>
                      <div>
                        <h4>
                          Order #{order.id || index + 1}
                        </h4>
                        <p>
                          {order.date
                            ? new Date(order.date).toLocaleDateString("en-IN")
                            : "Date not available"}
                        </p>
                      </div>

                      <div className="account-order-info">
                        <strong>
                          ₹{Number(order.total || order.amount || 0).toLocaleString("en-IN")}
                        </strong>
                        <span className="account-order-status">
                          {order.status || "Placed"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* WISHLIST */}
          {activeTab === "wishlist" && (
            <section>
              <div className="account-section-heading">
                <div>
                  <h2>My Wishlist</h2>
                  <p>Your favourite footwear saved for later.</p>
                </div>
                <i className="bi bi-heart"></i>
              </div>

              {wishlist.length === 0 ? (
                <div className="account-empty">
                  <i className="bi bi-heart"></i>
                  <h3>Your Wishlist is Empty</h3>
                  <p>Add your favourite products to your wishlist.</p>
                  <Link to="/products" className="account-primary-btn">
                    Explore Products
                  </Link>
                </div>
              ) : (
                <div className="account-wishlist-grid">
                  {wishlist.map((product) => (
                    <div
                      className="account-wishlist-card"
                      key={product.id}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                      />

                      <div className="account-wishlist-details">
                        <h4>{product.name}</h4>
                        <strong>
                          ₹{Number(product.price).toLocaleString("en-IN")}
                        </strong>

                        <div className="account-wishlist-actions">
                          <Link to="/products">View Products</Link>
                          <button
                            onClick={() => removeWishlist(product.id)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* ADDRESSES */}
          {activeTab === "address" && (
            <section>
              <div className="account-section-heading">
                <div>
                  <h2>My Addresses</h2>
                  <p>Manage your delivery addresses.</p>
                </div>
                <i className="bi bi-geo-alt"></i>
              </div>

              <form
                className="account-form address-form"
                onSubmit={saveAddress}
              >
                <h3>
                  {editingAddress ? "Edit Address" : "Add New Address"}
                </h3>

                <div className="account-form-grid">

                  <div className="account-field">
                    <label>Full Name</label>
                    <input
                      name="fullName"
                      value={addressForm.fullName}
                      onChange={handleAddressChange}
                      required
                      placeholder="Full name"
                    />
                  </div>

                  <div className="account-field">
                    <label>Phone Number</label>
                    <input
                      name="phone"
                      type="tel"
                      value={addressForm.phone}
                      onChange={handleAddressChange}
                      required
                      placeholder="Phone number"
                    />
                  </div>

                  <div className="account-field">
                    <label>PIN Code</label>
                    <input
                      name="pincode"
                      value={addressForm.pincode}
                      onChange={handleAddressChange}
                      required
                      placeholder="PIN code"
                    />
                  </div>

                  <div className="account-field">
                    <label>City</label>
                    <input
                      name="city"
                      value={addressForm.city}
                      onChange={handleAddressChange}
                      required
                      placeholder="City"
                    />
                  </div>

                  <div className="account-field">
                    <label>State</label>
                    <input
                      name="state"
                      value={addressForm.state}
                      onChange={handleAddressChange}
                      required
                      placeholder="State"
                    />
                  </div>

                  <div className="account-field full-width">
                    <label>Full Address</label>
                    <textarea
                      name="address"
                      value={addressForm.address}
                      onChange={handleAddressChange}
                      required
                      placeholder="House number, street, area..."
                      rows="3"
                    />
                  </div>

                </div>

                <button className="account-primary-btn" type="submit">
                  {editingAddress ? "Update Address" : "Save Address"}
                </button>

                {editingAddress && (
                  <button
                    type="button"
                    className="account-cancel-btn"
                    onClick={() => {
                      setEditingAddress(null);
                      setAddressForm({
                        fullName: "",
                        phone: "",
                        pincode: "",
                        address: "",
                        city: "",
                        state: ""
                      });
                    }}
                  >
                    Cancel
                  </button>
                )}
              </form>

              <div className="account-address-list">
                {addresses.map((address) => (
                  <div className="account-address-card" key={address.id}>
                    <div>
                      <h4>
                        <i className="bi bi-geo-alt"></i>
                        {address.fullName}
                      </h4>
                      <p>{address.address}</p>
                      <p>
                        {address.city}, {address.state} - {address.pincode}
                      </p>
                      <p>Phone: {address.phone}</p>
                    </div>

                    <div className="account-address-actions">
                      <button onClick={() => editAddress(address)}>
                        Edit
                      </button>
                      <button onClick={() => deleteAddress(address.id)}>
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* PASSWORD */}
          {activeTab === "password" && (
            <section>
              <div className="account-section-heading">
                <div>
                  <h2>Change Password</h2>
                  <p>Keep your ShoeAura account secure.</p>
                </div>
                <i className="bi bi-shield-lock"></i>
              </div>

              <form
                className="account-form password-form"
                onSubmit={changePassword}
              >
                <div className="account-field">
                  <label>Current Password</label>
                  <input
                    type="password"
                    name="currentPassword"
                    value={passwordForm.currentPassword}
                    onChange={handlePasswordChange}
                    placeholder="Enter current password"
                    required
                  />
                </div>

                <div className="account-field">
                  <label>New Password</label>
                  <input
                    type="password"
                    name="newPassword"
                    value={passwordForm.newPassword}
                    onChange={handlePasswordChange}
                    placeholder="Enter new password"
                    minLength="6"
                    required
                  />
                </div>

                <div className="account-field">
                  <label>Confirm New Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={passwordForm.confirmPassword}
                    onChange={handlePasswordChange}
                    placeholder="Confirm new password"
                    required
                  />
                </div>

                <button className="account-primary-btn" type="submit">
                  Update Password
                </button>

                <p className="account-security-note">
                  <i className="bi bi-info-circle"></i>
                  Password changes here use your existing localStorage
                  customer account. This is suitable for a project demo,
                  not production authentication.
                </p>
              </form>
            </section>
          )}
          {/* Logout
<button
  className="account-menu-item account-logout"
  onClick={handleLogout}
>
  <i className="bi bi-box-arrow-right"></i>
  <span>Logout</span>
</button> */}

        </main>
      </div>
    </div>
  );
}

export default Account;
