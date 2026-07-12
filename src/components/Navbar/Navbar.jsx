import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        HomeFinder
      </div>

      <ul className="nav-links">

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/properties">Properties</Link>
        </li>

        <li>
          <Link to="/buyer-login">Buy</Link>
        </li>

        <li>
          <Link to="/seller-login">Sell</Link>
        </li>

        <li>
          <Link to="/about">About</Link>
        </li>
        <li>
          <Link to="/FAQ">FAQ</Link>
        </li>
        <li>
          <Link to="/contact">Contact</Link>
        </li>

      </ul>

      <div className="auth-buttons">

        <Link
          to="/login"
          className="login-btn"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="register-btn"
        >
          Register
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;