import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts, saveProducts } from "../../utils/productStorage";
import "./AdminProducts.css";

const emptyForm = {
  name: "",
  price: "",
  category: "Casual",
  image: "",
  description: "",
  stock: "0",
};

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const updateProducts = (updatedProducts) => {
    setProducts(updatedProducts);
    saveProducts(updatedProducts);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const item = {
      name: form.name.trim(),
      price: Number(form.price),
      category: form.category,
      image: form.image.trim(),
      description: form.description.trim(),
      stock: Number(form.stock),
    };

    if (
      !item.name ||
      !item.image ||
      !Number.isFinite(item.price) ||
      item.price <= 0 ||
      !Number.isFinite(item.stock) ||
      item.stock < 0
    ) {
      alert("Please enter valid product details.");
      return;
    }

    if (editingId !== null) {
      const updatedProducts = products.map((product) =>
        product.id === editingId
          ? { ...product, ...item }
          : product
      );

      updateProducts(updatedProducts);
      alert("Product updated successfully!");
    } else {
      const newProduct = {
        id: Date.now(),
        ...item,
        rating: 4.5,
        reviews: 0,
      };

      updateProducts([...products, newProduct]);
      alert("Product added successfully!");
    }

    resetForm();
  };

  const handleEdit = (product) => {
    setEditingId(product.id);

    setForm({
      name: product.name || "",
      price: String(product.price ?? ""),
      category: product.category || "Casual",
      image: product.image || product.img || "",
      description: product.description || "",
      stock: String(product.stock ?? 0),
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    updateProducts(products.filter((product) => product.id !== id));

    if (editingId === id) {
      resetForm();
    }

    alert("Product deleted successfully!");
  };

  return (
    <div className="admin-products-page">
      <div className="admin-products-header">
        <div>
          <h1>Manage Products</h1>
          <p>Add, edit and manage ShoeAura products</p>
        </div>

        <Link
          to="/admin/dashboard"
          className="admin-products-back"
        >
          Dashboard
        </Link>
      </div>

      {/* Add / Edit Form */}
      <div className="admin-product-form-card">
        <h2>
          {editingId !== null ? "Edit Product" : "Add New Product"}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="admin-product-form-grid">
            <div className="admin-product-field">
              <label>Product Name</label>
              <input
                name="name"
                type="text"
                placeholder="Enter product name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="admin-product-field">
              <label>Price (₹)</label>
              <input
                name="price"
                type="number"
                min="1"
                placeholder="Enter price"
                value={form.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="admin-product-field">
              <label>Category</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                <option value="Casual">Casual</option>
                <option value="Sports">Sports</option>
                <option value="Running">Running</option>
                <option value="Formal">Formal</option>
                <option value="Sneakers">Sneakers</option>
              </select>
            </div>

            <div className="admin-product-field">
              <label>Stock</label>
              <input
                name="stock"
                type="number"
                min="0"
                placeholder="Enter stock quantity"
                value={form.stock}
                onChange={handleChange}
                required
              />
            </div>

            <div className="admin-product-field admin-product-full">
              <label>Image URL</label>
              <input
                name="image"
                type="url"
                placeholder="Paste product image URL"
                value={form.image}
                onChange={handleChange}
                required
              />
            </div>

            <div className="admin-product-field admin-product-full">
              <label>Description</label>
              <textarea
                name="description"
                rows="3"
                placeholder="Enter product description"
                value={form.description}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="admin-product-form-actions">
            <button
              className="admin-product-save"
              type="submit"
            >
              {editingId !== null ? "Update Product" : "Add Product"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                className="admin-product-cancel"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Product List */}
      <div className="admin-product-list-section">
        <h2>All Products ({products.length})</h2>

        <div className="admin-product-table-wrapper">
          <table className="admin-product-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.length > 0 ? (
                products.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <img
                        src={product.image || product.img}
                        alt={product.name}
                        className="admin-product-thumbnail"
                      />
                    </td>

                    <td>{product.name}</td>
                    <td>{product.category || "Footwear"}</td>
                    <td>
                      ₹{Number(product.price).toLocaleString("en-IN")}
                    </td>
                    <td>{product.stock ?? "—"}</td>

                    <td>
                      <button
                        type="button"
                        className="admin-product-edit"
                        onClick={() => handleEdit(product)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="admin-product-delete"
                        onClick={() => handleDelete(product.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center" }}>
                    No products available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminProducts;