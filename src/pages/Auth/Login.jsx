import "./Register.css";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="role-container">

      <div className="role-card">

        <h1>Login As</h1>

        <p>
          Select your account type
        </p>

        <div className="role-buttons">

          <Link
            to="/buyer-login"
            className="role-btn"
          >
            🏠 Buyer
            <span>Explore Properties</span>
          </Link>

          <Link
            to="/seller-login"
            className="role-btn"
          >
            🏢 Seller
            <span>Manage Listings</span>
          </Link>

          <Link
            to="/admin-login"
            className="role-btn"
          >
            👨‍💼 Admin
            <span>Manage Properties</span>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Login;