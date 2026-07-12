import "./FAQ.css";

function FAQ() {
  return (
    <div className="faq-page">

      <div className="faq-header">

        <h1>Frequently Asked Questions</h1>

        <p>
          Find answers to common questions about HomeFinder.
        </p>

      </div>

      <div className="faq-container">

        <div className="faq-item">
          <h3>How do I buy a property?</h3>
          <p>
            Browse properties, view details, contact the seller,
            and schedule a visit.
          </p>
        </div>

        <div className="faq-item">
          <h3>How do I list my property?</h3>
          <p>
            Register as a seller, login to your dashboard,
            and click Add Property.
          </p>
        </div>

        <div className="faq-item">
          <h3>Is registration free?</h3>
          <p>
            Yes, both buyer and seller registration are free.
          </p>
        </div>

        <div className="faq-item">
          <h3>How do I contact a seller?</h3>
          <p>
            Open the property details page and click
            Contact Seller.
          </p>
        </div>

        <div className="faq-item">
          <h3>Can I schedule a property visit?</h3>
          <p>
            Yes, use the Schedule Visit button available
            on the property details page.
          </p>
        </div>

      </div>

    </div>
  );
}

export default FAQ;