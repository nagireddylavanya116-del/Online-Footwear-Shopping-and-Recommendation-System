
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./CarouselBanner.css";

const slides = [
  {
    id: 1,
    title: "STEP INTO STYLE",
    highlight: "WITH SHoEAURA",
    description:
      "Discover stylish, comfortable and affordable footwear.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1800",
    tag: "NEW COLLECTION",
  },
  {
    id: 2,
    title: "WALK WITH",
    highlight: "CONFIDENCE",
    description:
      "Find your perfect pair with our latest sneaker collection.",
    image:
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=1800",
    tag: "TRENDING FOOTWEAR",
  },
  {
    id: 3,
    title: "YOUR STYLE",
    highlight: "YOUR FOOTWEAR",
    description:
      "Explore premium footwear made for every occasion.",
    image:
      "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=1800",
    tag: "EXPLORE COLLECTION",
  },
];

function CarouselBanner() {

  const [active, setActive] = useState(0);

  // Automatic slider
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  // Next slide
  const nextSlide = () => {
    setActive((prev) => (prev + 1) % slides.length);
  };

  // Previous slide
  const prevSlide = () => {
    setActive((prev) =>
      (prev - 1 + slides.length) % slides.length
    );
  };

  return (
    <section className="shoe-carousel">

      {/* Carousel Slides */}
      {slides.map((slide, index) => (

        <div
          key={slide.id}
          className={`shoe-slide ${
            active === index ? "active" : ""
          }`}
          style={{
            backgroundImage: `url("${slide.image}")`,
          }}
          aria-hidden={active !== index}
        >

          <div className="shoe-slide-overlay">

            <div className="container">

              <div className="shoe-slide-content">

                <span className="shoe-slide-tag">
                  {slide.tag}
                </span>

                <h1>
                  {slide.title}
                  <br />
                  <span>{slide.highlight}</span>
                </h1>

                <p>
                  {slide.description}
                </p>

                <Link
                  to="/products"
                  className="shoe-shop-btn"
                >
                  SHOP NOW
                  <i className="bi bi-arrow-right ms-2"></i>
                </Link>

              </div>

            </div>

          </div>

        </div>

      ))}

      {/* Previous Button */}
      <button
        type="button"
        className="shoe-arrow shoe-prev"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        <i className="bi bi-chevron-left"></i>
      </button>

      {/* Next Button */}
      <button
        type="button"
        className="shoe-arrow shoe-next"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        <i className="bi bi-chevron-right"></i>
      </button>

      {/* Carousel Dots */}
      <div className="shoe-dots">

        {slides.map((slide, index) => (

          <button
            type="button"
            key={slide.id}
            className={
              active === index ? "active" : ""
            }
            onClick={() => setActive(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={active === index ? "true" : undefined}
          />

        ))}

      </div>

    </section>
  );
}

export default CarouselBanner;
