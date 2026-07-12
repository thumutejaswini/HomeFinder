import "./Register.css";
import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="role-container">

      <div className="role-card">

        <h1>Register As</h1>

        <p>
          Choose how you want to use HomeFinder
        </p>

        <div className="role-buttons">

          <Link
            to="/buyer-register"
            className="role-btn"
          >
            🏠 Buyer
            <span>Find Your Dream Property</span>
          </Link>

          <Link
            to="/seller-register"
            className="role-btn"
          >
            🏢 Seller
            <span>List Your Properties</span>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Register;