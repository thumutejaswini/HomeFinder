import "./Enquiries.css";

function Enquiries() {

  const enquiries = [
    {
      id: 1,
      name: "Ravi Kumar",
      phone: "9876543210",
      property: "Luxury Villa - NRT",
      status: "New",
    },
    {
      id: 2,
      name: "Priya Sharma",
      phone: "9123456780",
      property: "Modern Apartment - Guntur",
      status: "Viewed",
    },
    {
      id: 3,
      name: "Kiran",
      phone: "9988776655",
      property: "Premium Plot - NRT",
      status: "Closed",
    },
  ];

  return (
    <div className="enquiries-container">

      <h1>Buyer Enquiries</h1>

      <div className="table-wrapper">

        <table>

          <thead>
            <tr>
              <th>Buyer Name</th>
              <th>Phone Number</th>
              <th>Property</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {enquiries.map((enquiry) => (
              <tr key={enquiry.id}>
                <td>{enquiry.name}</td>
                <td>{enquiry.phone}</td>
                <td>{enquiry.property}</td>
                <td>
                  <span className={`status ${enquiry.status.toLowerCase()}`}>
                    {enquiry.status}
                  </span>
                </td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Enquiries;