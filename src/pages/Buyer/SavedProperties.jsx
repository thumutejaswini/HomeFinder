import "./SavedProperties.css";

function SavedProperties() {

  const savedProperties = [
    {
      id: 1,
      title: "Luxury Villa",
      location: "NRT",
      price: "₹2.5 Cr",
      image:
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
    },
    {
      id: 2,
      title: "Modern Apartment",
      location: "Guntur",
      price: "₹75 Lakhs",
      image:
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
    },
  ];

  return (
    <div className="saved-container">

      <h1>❤️ Saved Properties</h1>

      <div className="saved-grid">

        {savedProperties.map((property) => (
          <div className="saved-card" key={property.id}>

            <img
              src={property.image}
              alt={property.title}
            />

            <div className="saved-content">

              <h3>{property.title}</h3>

              <p>{property.location}</p>

              <h4>{property.price}</h4>

              <button>
                View Details
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default SavedProperties;