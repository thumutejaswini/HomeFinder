import "./BuyerDashboard.css";
import { Link } from "react-router-dom";

function BuyerDashboard() {
  return (
    <div className="buyer-dashboard">

      <div className="buyer-header">

        <h1>Welcome Back 👋</h1>

        <p>
          Explore properties.
        </p>

        <Link
          to="/buyer-profile"
          className="profile-btn"
        >
          My Profile
        </Link>

      </div>

      <div className="buyer-cards">

        <div className="buyer-card">
          <h2>150+</h2>
          <p>Available Properties</p>
        </div>

        <Link
          to="/saved-properties"
          className="dashboard-link"
        >
          <div className="buyer-card">
            <h2>20</h2>
            <p>Saved Properties ❤️</p>
          </div>
        </Link>

        <div className="buyer-card">
          <h2>12</h2>
          <p>Recent Views</p>
        </div>

      </div>

      <div className="recommended-section">

        <h2>Recommended Properties</h2>

        <div className="recommended-grid">

          <div className="property-box">
            <img
              src="https://images.unsplash.com/photo-1568605114967-8130f3a36994"
              alt="Villa"
            />
            <h3>Luxury Villa</h3>
            <p>NRT</p>
            <span>₹2.5 Cr</span>
          </div>

          <div className="property-box">
            <img
              src="https://images.unsplash.com/photo-1570129477492-45c003edd2be"
              alt="Apartment"
            />
            <h3>Modern Apartment</h3>
            <p>Guntur</p>
            <span>₹75 Lakhs</span>
          </div>

        </div>

      </div>

    </div>
  );
}

export default BuyerDashboard;