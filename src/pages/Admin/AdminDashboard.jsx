import "./AdminDashboard.css";
import { Link } from "react-router-dom";

function AdminDashboard() {
  return (
    <div className="admin-dashboard">

      <div className="admin-sidebar">

        <h2>HomeFinder Admin</h2>

        <ul>

          <li>
            <Link
              to="/admin-dashboard"
              className="admin-link"
            >
              📊 Dashboard
            </Link>
          </li>

         <Link
  to="/manage-properties"
  className="admin-link"
>
  🏠 Manage Properties
</Link>

          <li>
            <Link
              to="/manage-users"
              className="admin-link"
            >
              👥 Manage Users
            </Link>
          </li>

          <li>
            <Link
              to="/admin-login"
              className="admin-link"
            >
              🚪 Logout
            </Link>
          </li>

        </ul>

      </div>

      <div className="admin-content">

        <h1>Admin Dashboard</h1>

        <div className="admin-cards">

          <div className="admin-card">
            <h2>150</h2>
            <p>Total Properties</p>
          </div>

          <div className="admin-card">
            <h2>25</h2>
            <p>Pending Approvals</p>
          </div>

          <div className="admin-card">
            <h2>120</h2>
            <p>Approved Properties</p>
          </div>

          <div className="admin-card">
            <h2>320</h2>
            <p>Registered Users</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;