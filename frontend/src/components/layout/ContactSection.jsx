import { useState } from "react";
import { motion } from "motion/react";

import "./Contactsection.css";

function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const dealerPhone = (import.meta.env.VITE_DEALER_PHONE || "").trim();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
    setName("");
    setPhone("");
    setMessage("");
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <motion.div
          className="contact-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="contact-eyebrow">GET IN TOUCH</span>
          <h2 className="contact-title">
            Let's Find Your
            <span> Next Car.</span>
          </h2>
          <p className="contact-description">
            Have a question or interested in a vehicle? Send us a message and
            our team will get back to you.
          </p>
        </motion.div>

        <motion.div
          className="contact-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p>We're here to help you with your car-buying journey.</p>

            <div className="contact-info-item">
              <span>PHONE</span>
              <p>{dealerPhone || "Available on vehicle enquiry"}</p>
            </div>

            <div className="contact-info-item">
              <span>LOCATION</span>
              <p>Apex Motors Showroom, Belagavi</p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="contact-name">Your Name *</label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="Enter your name"
              required
            />

            <label htmlFor="contact-phone">Phone Number *</label>
            <input
              id="contact-phone"
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="Enter your phone number"
              required
            />

            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              rows="4"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="Tell us how we can help"
            />

            <button type="submit">
              Send Message <span aria-hidden="true">↗</span>
            </button>

            {submitted && (
              <p className="contact-form-status" role="status">
                Thank you for reaching out. For immediate enquiries, please use
                WhatsApp or Call on any vehicle listing.
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}

export default ContactSection;
