import "./HeroSection.css";

function HeroSection() {
  return (
    <section className="hero">

      <div className="hero-left">

        <h1>
          Find Your Dream Property
        
        </h1>

        <p>
          Buy plots, villas, apartments and houses
          from trusted sellers.
        </p>

        <button>
          Explore Properties
        </button>

      </div>

      <div className="hero-right">

        <img
          src="https://images.unsplash.com/photo-1568605114967-8130f3a36994"
          alt="house"
        />

      </div>

    </section>
  );
}

export default HeroSection;