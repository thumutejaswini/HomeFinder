import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">

      <div className="contact-header">

        <h1>Contact Us</h1>

        <p>
          We'd love to hear from you. Get in touch with us.
        </p>

      </div>

      <div className="contact-content">

        <div className="contact-info">

          <h2>Office Information</h2>

          <p>📍 Guntur Main Road, Andhra Pradesh</p>

          <p>📞 +91 9876543210</p>

          <p>📧 support@homefinder.com</p>

          <p>🕒 Mon - Sat : 9:00 AM - 6:00 PM</p>

        </div>

        <div className="contact-form-container">

          <h2>Send a Message</h2>

          <form className="contact-form">

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Your Email"
            />

            <input
              type="tel"
              placeholder="Phone Number"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Contact;