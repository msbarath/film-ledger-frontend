// Contact page with contact information
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page">
      <div className="contact-container">
        <h1>Contact Us</h1>
        <p className="contact-intro">
          Have questions or feedback? Feel free to reach out to us.
        </p>

        <div className="contact-info">
          <div className="contact-item">
            <div className="contact-icon">✉️</div>
            <div className="contact-details">
              <div className="contact-label">Email</div>
              <a href="mailto:barathms0007@gmail.com">barathms0007@gmail.com</a>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">📞</div>
            <div className="contact-details">
              <div className="contact-label">Phone</div>
              <a href="tel:9655150590">9655150590</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
