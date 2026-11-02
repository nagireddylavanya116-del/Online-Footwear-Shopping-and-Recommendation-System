import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="col-md-4 col-lg-3 mb-4">
      <div className="card product-card h-100">
        <img
          src={product.image}
          className="card-img-top product-image"
          alt={product.name}
        />

        <div className="card-body">
          <p className="text-secondary small mb-1">
            AURA ORIGINALS
          </p>

          <h5 className="card-title">{product.name}</h5>

          <p className="fw-bold">₹{product.price.toLocaleString("en-IN")}</p>

          <Link
            to={`/product/${product.id}`}
            className="btn btn-dark w-100"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
