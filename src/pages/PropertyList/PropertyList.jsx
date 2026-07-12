import "./PropertyList.css";
import PropertyCard from "../../components/PropertyCard/PropertyCard";
import SearchFilter from "../../components/SearchFilter/SearchFilter";
import properties from "../../data/properties";

function PropertyList() {
  return (
    <div className="property-list-page">

      <div className="property-header">

        <h1>Explore Properties</h1>

        <p>
          Find your dream property in nearby locations.
        </p>

      </div>

      <SearchFilter />

      <div className="property-grid">

        {properties.map((property) => (
          <PropertyCard
            key={property.id}
            property={property}
          />
        ))}

      </div>

    </div>
  );
}

export default PropertyList;