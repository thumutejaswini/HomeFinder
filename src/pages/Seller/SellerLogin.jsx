import "./SellerLogin.css";
import { useNavigate } from "react-router-dom";

function SellerLogin() {

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Temporary frontend navigation
    navigate("/seller-dashboard");
  };

  return (
    <div className="auth-container">

      <div className="auth-left">

        <div className="auth-card">

          <h1>Seller Login</h1>

          <p>
            Login to manage your properties.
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

        </div>

      </div>

      <div className="auth-right">

        <img
          src="https://images.unsplash.com/photo-1560518883-ce09059eeffa"
          alt="Seller"
        />

      </div>

    </div>
  );
}

export default SellerLogin;