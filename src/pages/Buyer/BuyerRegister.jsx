import "./BuyerRegister.css";
import { Link } from "react-router-dom";

function BuyerRegister() {
  return (
    <div className="auth-container">

      <div className="auth-left">

        <div className="auth-card">

          <h1>Create Buyer Account</h1>

          <p>
            Register to explore and save your dream properties.
          </p>

          <form>

            <input
              type="text"
              placeholder="Full Name"
            />

            <input
              type="email"
              placeholder="Email Address"
            />

            <input
              type="tel"
              placeholder="Phone Number"
            />

            <input
              type="password"
              placeholder="Password"
            />

            <input
              type="password"
              placeholder="Confirm Password"
            />

            <button type="submit">
              Create Account
            </button>

          </form>

          <span>
            Already have an account?{" "}
            <Link to="/buyer-login" className="auth-link">
              Login
            </Link>
          </span>

        </div>

      </div>

      <div className="auth-right">

        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
          alt="Property"
        />

      </div>

    </div>
  );
}

export default BuyerRegister;