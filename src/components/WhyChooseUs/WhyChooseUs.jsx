import "./WhyChooseUs.css";

function WhyChooseUs() {
  return (
    <section className="why-us">

      <div className="why-left">
        <h2>Why Choose HomeFinder?</h2>

        <p>
          Discover verified properties across
          NRT, Guntur, Amaravati and nearby locations.
        </p>

        <div className="feature">
          ✅ Verified Sellers
        </div>

        <div className="feature">
          ✅ Trusted Property Listings
        </div>

        <div className="feature">
          ✅ Easy Property Search
        </div>

        <div className="feature">
          ✅ Direct Buyer-Seller Communication
        </div>
      </div>

      <div className="why-right">
        <img
          src="https://images.unsplash.com/photo-1560518883-ce09059eeffa"
          alt="property"
        />
      </div>

    </section>
  );
}

export default WhyChooseUs;