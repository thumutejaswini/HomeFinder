import "./BuyerPropertyDetails.css";

function BuyerPropertyDetails() {
  return (
    <div className="property-details">

      <div className="property-image">

        <img
          src="https://images.unsplash.com/photo-1568605114967-8130f3a36994"
          alt="Property"
        />

      </div>

      <div className="property-info">

        <h1>Luxury Villa</h1>

        <h2>₹2.5 Cr</h2>

        <p>
          📍 NRT, Andhra Pradesh
        </p>

        <div className="property-features">

          <div>🛏 4 Bedrooms</div>
          <div>🚿 3 Bathrooms</div>
          <div>📐 2500 Sq Ft</div>
          <div>🧭 East Facing</div>

        </div>

        <h3>Description</h3>

        <p>
          Beautiful luxury villa located in a prime area of NRT
          with spacious rooms, parking area, garden and modern
          amenities.
        </p>

        <div className="action-buttons">

          <button className="contact-btn">
            Contact Seller
          </button>

          <button className="visit-btn">
            Schedule Visit
          </button>

        </div>

      </div>

    </div>
  );
}

export default BuyerPropertyDetails;