import "./About.css";

function About() {
  return (
    <div className="about-page">

      <div className="about-hero">

        <h1>About HomeFinder</h1>

        <p>
          Helping buyers find their dream properties and
          sellers connect with genuine customers.
        </p>

      </div>

      <div className="about-content">

        <div className="about-card">
          <h2>Our Mission</h2>

          <p>
            To simplify property buying and selling through
            a trusted and user-friendly platform.
          </p>
        </div>

        <div className="about-card">
          <h2>Our Vision</h2>

          <p>
            To become the most trusted real-estate platform
            in Our surrounding regions.
          </p>
        </div>

        <div className="about-card">
          <h2>Why Choose Us?</h2>

          <ul>
            <li>Verified Property Listings</li>
            <li>Direct Buyer-Seller Connection</li>
            <li>Easy Property Search</li>
            <li>Schedule Property Visits</li>
          </ul>
        </div>

      </div>

    </div>
  );
}

export default About;