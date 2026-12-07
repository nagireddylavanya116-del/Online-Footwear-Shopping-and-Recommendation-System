
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import products from "../data/products";
import "./FlashSales.css";

function FlashSales() {

  const [time, setTime] = useState(86400);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prev) => prev > 0 ? prev - 1 : 86400);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = String(Math.floor(time / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((time % 3600) / 60)).padStart(2, "0");
  const seconds = String(time % 60).padStart(2, "0");

  return (
    <section className="flash-sales-section">

      <div className="container">

        <div className="flash-heading text-center">

          <span className="flash-label">
            🔥 LIMITED TIME OFFER
          </span>

          <h2>FLASH SALES</h2>

          <p>
            Grab your favourite footwear before the offer ends!
          </p>

          <div className="countdown">

            <div>
              <strong>{hours}</strong>
              <span>Hours</span>
            </div>

            <div>
              <strong>{minutes}</strong>
              <span>Minutes</span>
            </div>

            <div>
              <strong>{seconds}</strong>
              <span>Seconds</span>
            </div>

          </div>

        </div>

        <div className="row g-4 mt-4">

          {products.slice(0, 4).map((product) => {

            const originalPrice = Math.round(product.price * 1.25);

            return (

              <div
                className="col-lg-3 col-md-6"
                key={product.id}
              >

                <div className="flash-card">

                  <span className="discount-badge">
                    20% OFF
                  </span>

                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  <div className="flash-card-body">

                    <h5>{product.name}</h5>

                    <div className="flash-prices">

                      <strong>
                        ₹{product.price.toLocaleString("en-IN")}
                      </strong>

                      <del>
                        ₹{originalPrice.toLocaleString("en-IN")}
                      </del>

                    </div>

                    <p className="save-text">
                      You Save ₹{(originalPrice - product.price).toLocaleString("en-IN")}
                    </p>

                    <Link
                      to={`/products/${product.id}`}
                      className="flash-btn"
                    >
                      Shop Now
                    </Link>

                  </div>

                </div>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
}

export default FlashSales;
