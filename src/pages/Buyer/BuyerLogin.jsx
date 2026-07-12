import "./BuyerLogin.css";
import { Link, useNavigate } from "react-router-dom";

function BuyerLogin() {

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Temporary frontend navigation
    navigate("/buyer-dashboard");
  };

  return (
    <div className="auth-container">

      <div className="auth-left">

        <div className="auth-card">

          <h1>Welcome Back</h1>

          <p>
            Login to explore your dream properties.
          </p>

          <form onSubmit={handleLogin}>

            <input
              type="email"
              placeholder="Email Address"
              required
            />

            <input
              type="password"
              placeholder="Password"
              required
            />

            <button type="submit">
              Login
            </button>

          </form>

          <span>
            Don't have an account?{" "}
            <Link
              to="/buyer-register"
              className="auth-link"
            >
              Register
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

export default BuyerLogin;