import React from "react";

function Footer() {
  return (
    <>
      <style>{`
        .shoe-footer {
          width: 100%;
          background-color: #212529;
          color: white;
          padding: 50px 6% 20px;
          box-sizing: border-box;
        }

        .footer-container {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 40px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .footer-column h3 {
          font-size: 23px;
          font-weight: 500;
          margin: 0 0 15px;
          color: white;
        }

        .footer-column p {
          font-size: 16px;
          line-height: 1.8;
          margin: 0;
          max-width: 280px;
          color: white;
        }

        .footer-column a {
          display: block;
          color: white;
          text-decoration: none;
          margin-bottom: 15px;
          font-size: 16px;
          transition: color 0.3s;
        }

        .footer-column a:hover {
          color: #bdbdbd;
        }

        .footer-social {
          display: flex;
          flex-direction: row;
          flex-wrap: wrap;
          gap: 15px;
        }

        .footer-social a {
          margin-bottom: 0;
        }

        .footer-bottom {
          max-width: 1400px;
          margin: 35px auto 0;
          padding-top: 20px;
          border-top: 1px solid #555;
          text-align: center;
        }

        .footer-bottom p {
          margin: 0;
          font-size: 16px;
          color: white;
        }

        /* Tablet responsive */
        @media (max-width: 900px) {
          .footer-container {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 35px;
          }
        }

        /* Mobile responsive */
        @media (max-width: 500px) {
          .shoe-footer {
            padding: 35px 25px 20px;
          }

          .footer-container {
            grid-template-columns: 1fr;
            gap: 25px;
          }

          .footer-column h3 {
            font-size: 21px;
          }

          .footer-bottom p {
            font-size: 14px;
          }
        }
      `}</style>

      <footer className="shoe-footer">
        <div className="footer-container">

          {/* Column 1: Brand */}
          <div className="footer-column">
            <h3>ShoeAura</h3>
            <p>
              Step into style and comfort with ShoeAura.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-column">
            <h3>Quick Links</h3>
            <a href="/">Home</a>
            <a href="/shop">Products</a>
            <a href="/wishlist">Wishlist</a>
            <a href="/cart">Cart</a>
          </div>

          {/* Column 3: Customer Service */}
          <div className="footer-column">
            <h3>Customer Service</h3>
            <a href="/contact">Contact Us</a>
            <a href="/shipping">Shipping</a>
            <a href="/returns">Returns</a>
            <a href="/faqs">FAQs</a>
          </div>

          {/* Column 4: Social Media */}
          <div className="footer-column">
            <h3>Follow Us</h3>

            <div className="footer-social">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
              >
                Facebook
              </a>

              <a
                href="https://x.com/"
                target="_blank"
                rel="noreferrer"
              >
                Twitter
              </a>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          <p>© 2026 ShoeAura. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default Footer;
