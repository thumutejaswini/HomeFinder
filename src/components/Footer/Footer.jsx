import "./Footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-section">

          <h2>HomeFinder</h2>

          <p>
            Your trusted property partner helping buyers and sellers
            connect across NRT, Guntur and nearby locations.
          </p>

        </div>

        <div className="footer-section">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>

          <Link to="/properties">Properties</Link>

          <Link to="/about">About Us</Link>

          <Link to="/contact">Contact Us</Link>

        </div>

        <div className="footer-section">

          <h3>Popular Locations</h3>

          <p>Narasaraopet</p>

          <p>Guntur</p>

          <p>Vijayawada</p>

        </div>

        <div className="footer-section">

          <h3>Contact</h3>

          <p>📧 support@homefinder.com</p>

          <p>📞 +91 9876543210</p>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © 2026 HomeFinder. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;