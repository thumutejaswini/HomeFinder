import "./ManageProperties.css";

function ManageProperties() {

  const properties = [
    {
      id: 1,
      title: "Luxury Villa",
      seller: "Ramesh",
      location: "Guntur",
      status: "Pending"
    },
    {
      id: 2,
      title: "Modern Apartment",
      seller: "Suresh",
      location: "Vijayawada",
      status: "Pending"
    }
  ];

  return (
    <div className="manage-properties">

      <h1>Pending Property Approvals</h1>

      <div className="property-list">

        {properties.map((property) => (

          <div
            key={property.id}
            className="property-card"
          >

            <h2>{property.title}</h2>

            <p>
              Seller: {property.seller}
            </p>

            <p>
              Location: {property.location}
            </p>

            <p>
              Status: {property.status}
            </p>

            <div className="action-buttons">

              <button className="approve-btn">
                Approve
              </button>

              <button className="reject-btn">
                Reject
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default ManageProperties;