import "./ContactSeller.css";

function ContactSeller() {
  return (
    <div className="contact-container">

      <div className="contact-card">

        <h1>Contact Seller</h1>

        <p>
          Interested in this property? Send your enquiry.
        </p>

        <form className="contact-form">

          <input
            type="text"
            placeholder="Full Name"
          />

          <input
            type="email"
            placeholder="Email Address"
          />

          <input
            type="tel"
            placeholder="Phone Number"
          />

          <textarea
            rows="5"
            placeholder="Enter your message..."
          ></textarea>

          <button type="submit">
            Send Enquiry
          </button>

        </form>

      </div>

    </div>
  );
}

export default ContactSeller;