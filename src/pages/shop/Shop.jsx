import { useState } from "react";
import "./Shop.css";

const productsData = [
  {
    id: 1,
    name: "Nike Red Running Shoes",
    category: "Running",
    price: 2499,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  },
  {
    id: 2,
    name: "Classic White Sneakers",
    category: "Casual",
    price: 1999,
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600",
  },
  {
    id: 3,
    name: "Premium Formal Shoes",
    category: "Formal",
    price: 2999,
    image:
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600",
  },
  {
    id: 4,
    name: "Sports Training Shoes",
    category: "Sports",
    price: 1799,
    image:
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600",
  },
  {
    id: 5,
    name: "Black Casual Sneakers",
    category: "Casual",
    price: 2299,
    image:
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600",
  },
  {
    id: 6,
    name: "Everyday Running Shoes",
    category: "Running",
    price: 1499,
    image:
      "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600",
  },
  {
    id: 7,
    name: "Comfort Walking Shoes",
    category: "Sports",
    price: 1899,
    image:
      "https://images.unsplash.com/photo-1539185441755-769473a23570?w=600",
  },
  {
    id: 8,
    name: "Stylish Everyday Sneakers",
    category: "Casual",
    price: 1599,
    image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600",
  },
];

function Shop() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [cart, setCart] = useState([]);

  let filteredProducts = productsData.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  const addToCart = (product) => {
    setCart((previousCart) => [...previousCart, product]);
    alert(`${product.name} added to cart!`);
  };

  return (
    <main className="shop-page">
      <section className="shop-banner">
        <h1>Our Footwear Collection</h1>
        <p>Discover your perfect pair with ShoeAura.</p>
      </section>

      <section className="shop-container">
        <div className="shop-toolbar">
          <input
            type="text"
            placeholder="Search shoes..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search shoes"
          />

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Filter by category"
          >
            <option value="All">All Categories</option>
            <option value="Running">Running</option>
            <option value="Casual">Casual</option>
            <option value="Formal">Formal</option>
            <option value="Sports">Sports</option>
          </select>

          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            aria-label="Sort products"
          >
            <option value="default">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        <div className="shop-results">
          <h2>Shop All Shoes</h2>
          <p>{filteredProducts.length} products found</p>
        </div>

        <div className="shop-product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <article className="shop-product-card" key={product.id}>
                <div className="shop-product-image">
                  <img src={product.image} alt={product.name} />

                  <span className="shop-category-badge">
                    {product.category}
                  </span>
                </div>

                <div className="shop-product-info">
                  <h3>{product.name}</h3>

                  <p className="shop-product-price">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>

                  <button
                    className="shop-add-button"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
            ))
          ) : (
            <div className="shop-empty">
              <h3>No shoes found</h3>
              <p>Try another search or category.</p>
              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Shop;