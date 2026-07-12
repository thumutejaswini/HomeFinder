import "./MyProperties.css";

function MyProperties() {

  const properties = [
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
    {
      id: 3,
      title: "Premium Plot",
      location: "NRT",
      price: "₹45 Lakhs",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    },
  ];

  return (
    <div className="my-properties">

      <h1>My Properties</h1>

      <div className="properties-grid">

        {properties.map((property) => (
          <div className="property-card" key={property.id}>

            <img
              src={property.image}
              alt={property.title}
            />

            <div className="property-content">

              <h3>{property.title}</h3>

              <p>{property.location}</p>

              <h4>{property.price}</h4>

              <div className="property-actions">

                <button className="edit-btn">
                  Edit
                </button>

                <button className="delete-btn">
                  Delete
                </button>

              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default MyProperties;