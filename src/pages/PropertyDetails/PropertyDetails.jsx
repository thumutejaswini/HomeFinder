import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import properties from "../../data/properties";
import "./PropertyDetails.css";

function PropertyDetails() {

  const { id } = useParams();

  const property = properties.find(
    (item) => item.id === Number(id)
  );

  if (!property) {
    return <h2>Property Not Found</h2>;
  }

  const propertyImages = [
    property.image,
    property.image,
    property.image,
    property.image,
  ];

  const [currentImage, setCurrentImage] = useState(0);
  const [showModal, setShowModal] = useState(false);

  const nextImage = () => {
    setCurrentImage(
      (prev) => (prev + 1) % propertyImages.length
    );
  };

  const prevImage = () => {
    setCurrentImage(
      (prev) =>
        prev === 0
          ? propertyImages.length - 1
          : prev - 1
    );
  };

  return (
    <>
      <div className="details-page">

        <div className="details-image">

          <button
            className="carousel-btn left"
            onClick={prevImage}
          >
            ❮
          </button>

          <img
            src={propertyImages[currentImage]}
            alt={property.title}
            className="carousel-image"
            onClick={() => setShowModal(true)}
          />

          <button
            className="carousel-btn right"
            onClick={nextImage}
          >
            ❯
          </button>

        </div>

        <div className="details-content">

          <h1>{property.title}</h1>

          <h2>{property.price}</h2>

          <p>{property.location}</p>

          <div className="details-info">

            <span>{property.type}</span>

            <span>{property.sqft}</span>

            <span>{property.facing}</span>

          </div>

          <p className="description">
            {property.description}
          </p>

          <div className="action-buttons">

            <Link
              to="/contact-seller"
              className="contact-btn"
            >
              Contact Seller
            </Link>

            <Link
              to="/schedule-visit"
              className="visit-btn"
            >
              Schedule Visit
            </Link>

          </div>

        </div>

      </div>

      {showModal && (
        <div
          className="image-modal"
          onClick={() => setShowModal(false)}
        >
          <img
            src={propertyImages[currentImage]}
            alt="Property"
            className="modal-image"
          />
        </div>
      )}
    </>
  );
}

export default PropertyDetails;