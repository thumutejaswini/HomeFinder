import "./BuyerProfile.css";

function BuyerProfile() {
  return (
    <div className="buyer-profile-container">

      <div className="buyer-profile-card">

        <div className="profile-header">

          <img
            src="https://i.pravatar.cc/150?img=12"
            alt="Profile"
          />

          <h2>AAAA</h2>

          <p>Buyer Account</p>

        </div>

        <form className="buyer-profile-form">

          <input
            type="text"
            placeholder="Full Name"
            defaultValue="aaaa"
          />

          <input
            type="email"
            placeholder="Email Address"
            defaultValue="aaaa@gmail.com"
          />

          <input
            type="tel"
            placeholder="Phone Number"
            defaultValue="9876543210"
          />

          <input
            type="text"
            placeholder="Preferred Location"
            defaultValue="NRT"
          />

          <textarea
            rows="4"
            placeholder="About Yourself"
            defaultValue="Looking for villas and apartments."
          ></textarea>

          <button type="submit">
            Update Profile
          </button>

        </form>

      </div>

    </div>
  );
}

export default BuyerProfile;