import "./SellerRegister.css";

function SellerRegister() {
  return (
    <div className="auth-container">

      <div className="auth-left">

        <div className="auth-card">

          <h1>Register as Seller</h1>

          <p>
            Start listing properties on HomeFinder.
          </p>

          <form>

            <input
              type="text"
              placeholder="Seller Name"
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
              type="text"
              placeholder="Agency Name (Optional)"
            />

            <button type="submit">
              Register
            </button>

          </form>

        </div>

      </div>

      <div className="auth-right">

        <img
          src="https://images.unsplash.com/photo-1600585154526-990dced4db0d"
          alt="Property"
        />

      </div>

    </div>
  );
}

export default SellerRegister;