import "./FeaturedProperties.css";
import PropertyCard from "../PropertyCard/PropertyCard";
import properties from "../../data/properties";

function FeaturedProperties() {
  return (
    <section className="featured">

      <h2>Featured Properties</h2>

      <div className="property-grid">

        {properties.map((property) => (
          <PropertyCard
            key={property.id}
            property={property}
          />
        ))}

      </div>

    </section>
  );
}

export default FeaturedProperties;