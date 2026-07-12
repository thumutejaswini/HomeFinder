import "./SellerProfile.css";

function SellerProfile() {
  return (
    <div className="profile-container">

      <div className="profile-card">

        <h1>Seller Profile</h1>

        <div className="profile-image-section">

          <img
            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            alt="Profile"
          />

          <input type="file" />
        </div>

        <form className="profile-form">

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
            type="text"
            placeholder="Agency Name"
          />

          <textarea
            rows="5"
            placeholder="About Seller"
          ></textarea>

          <button type="submit">
            Update Profile
          </button>

        </form>

      </div>

    </div>
  );
}

export default SellerProfile;