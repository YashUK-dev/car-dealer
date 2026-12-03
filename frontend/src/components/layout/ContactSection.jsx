import { motion } from "motion/react";

import "./ContactSection.css";

function ContactSection() {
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
              <p>Dealer phone number</p>
            </div>

            <div className="contact-info-item">
              <span>LOCATION</span>
              <p>Dealership location</p>
            </div>
          </div>

          <form className="contact-form">
            <label htmlFor="contact-name">Your Name</label>
            <input
              id="contact-name"
              type="text"
              placeholder="Enter your name"
            />

            <label htmlFor="contact-phone">Phone Number</label>
            <input
              id="contact-phone"
              type="tel"
              placeholder="Enter your phone number"
            />

            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              rows="4"
              placeholder="Tell us how we can help"
            />

            <button type="submit">
              Send Message <span>↗</span>
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

export default ContactSection;
