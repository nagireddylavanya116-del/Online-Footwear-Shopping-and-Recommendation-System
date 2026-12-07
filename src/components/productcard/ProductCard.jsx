
import React from "react";
import { useWishlist } from "../../context/WishlistContext";

function ProductCard({ product }) {
  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist
  } = useWishlist();

  const liked = isInWishlist(product.id);

  const handleLike = () => {
    if (liked) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="card p-3 position-relative">

      <button
        onClick={handleLike}
        className="wishlist-btn"
        aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
      >
        <i className={liked ? "bi bi-heart-fill" : "bi bi-heart"}></i>
      </button>

      <img
        src={product.image}
        alt={product.name}
        className="card-img-top"
      />

      <h5>{product.name}</h5>
      <p>{product.price}</p>

    </div>
  );
}

export default ProductCard;
