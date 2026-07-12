import "./PropertyCard.css";
import { Link } from "react-router-dom";

function PropertyCard({ property }) {
  return (
    <div className="property-card">

      <img
        src={property.image}
        alt={property.title}
      />

      <div className="property-info">

        <h3>{property.title}</h3>

        <p>{property.location}</p>

        <h4>{property.price}</h4>

        <div className="property-actions">

          <button className="save-btn">
            ❤️ Save
          </button>

          <Link
            to={`/property/${property.id}`}
            className="details-btn"
          >
            View Details
          </Link>

        </div>

      </div>

    </div>
  );
}

export default PropertyCard;