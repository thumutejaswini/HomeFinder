import "./AdminLogin.css";
import { useNavigate } from "react-router-dom";

function AdminLogin() {

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    navigate("/admin-dashboard");
  };

  return (
    <div className="admin-login-container">

      <div className="admin-login-card">

        <h1>Admin Login</h1>

        <p>
          Login to manage properties and users.
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            placeholder="Admin Email"
          />

          <input
            type="password"
            placeholder="Password"
          />

          <button type="submit">
            Login
          </button>

        </form>

      </div>

    </div>
  );
}

export default AdminLogin;