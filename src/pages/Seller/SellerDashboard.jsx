import "./SellerDashboard.css";
import { Link } from "react-router-dom";

function SellerDashboard() {
  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <div className="sidebar">

        <h2>HomeFinder</h2>

        <ul>

          <li>
            <Link
              to="/seller-dashboard"
              className="sidebar-link"
            >
              📊 Dashboard
            </Link>
          </li>

          <li>
            <Link
              to="/add-property"
              className="sidebar-link"
            >
              ➕ Add Property
            </Link>
          </li>

          <li>
            <Link
              to="/my-properties"
              className="sidebar-link"
            >
              🏠 My Properties
            </Link>
          </li>

          <li>
            <Link
              to="/enquiries"
              className="sidebar-link"
            >
              📩 Enquiries
            </Link>
          </li>

          <li>
            <Link
              to="/seller-profile"
              className="sidebar-link"
            >
              👤 Profile
            </Link>
          </li>

          <li>
            <Link
              to="/seller-login"
              className="sidebar-link"
            >
              🚪 Logout
            </Link>
          </li>

        </ul>

      </div>

      {/* Main Content */}
      <div className="dashboard-content">

        <h1>Seller Dashboard</h1>

        <div className="dashboard-cards">

          <div className="card">
            <h2>25</h2>
            <p>Total Properties</p>
          </div>

          <div className="card">
            <h2>18</h2>
            <p>Active Listings</p>
          </div>

          <div className="card">
            <h2>420</h2>
            <p>Property Views</p>
          </div>

          <div className="card">
            <h2>15</h2>
            <p>Buyer Enquiries</p>
          </div>

        </div>

        {/* Recent Activity Section */}

        <div className="recent-section">

          <h2>Recent Properties</h2>

          <div className="recent-card">
            <p>🏠 Luxury Villa - NRT</p>
            <span>Published 2 days ago</span>
          </div>

          <div className="recent-card">
            <p>🏢 Modern Apartment - Guntur</p>
            <span>Published 5 days ago</span>
          </div>

        </div>

      </div>

    </div>
  );
}

export default SellerDashboard;