
import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "../pages/home/Home";
import Products from "../pages/product/Products";
import ProductDetails from "../pages/product/ProductDetails/ProductDetails";
import Shop from "../pages/shop/Shop";
import Cart from "../pages/cart/Cart";
import Wishlist from "../pages/wishlist/Wishlist";
import Login from "../pages/login/login";
import Register from "../pages/register/register";
import Checkout from "../pages/checkout/Checkout";
import CustomFootwear from "../pages/custom/CustomFootwear";
import Account from "../pages/account/Account";

import AdminLogin from "../pages/admin/AdminLogin";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminProducts from "../pages/admin/AdminProducts";

function AppRoutes() {
  return (
    <Routes>
      {/* Customer Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:id" element={<ProductDetails />} />
      <Route path="/ProductDetails" element={<ProductDetails />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/custom-footwear" element={<CustomFootwear />} />

      {/* My Account */}
      <Route path="/account" element={<Account />} />

      {/* Admin Pages */}
      <Route path="/admin" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/products" element={<AdminProducts />} />

    </Routes>
  );
}

export default AppRoutes;
