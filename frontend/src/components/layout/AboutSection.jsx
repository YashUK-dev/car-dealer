import { motion } from "motion/react";

import "./AboutSection.css";

function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        {/* Left side: About content */}
        <motion.div
          className="about-content"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span className="about-eyebrow">MORE THAN JUST A CAR DEALERSHIP</span>

          <h2 className="about-title">
            A Better Way to
            <span> Find Your Next Car.</span>
          </h2>

          <motion.p
            className="about-description"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: 0.7,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            Finding the right pre-owned car should feel exciting, not
            complicated. We bring together carefully selected vehicles, clear
            information and a straightforward buying experience.
          </motion.p>

          <motion.p
            className="about-description"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: 0.7,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            From exploring your options to taking the keys, we're here to help
            you make a confident decision.
          </motion.p>

          {/* Dealership highlights */}
          <div className="about-highlights">
            <div className="about-highlight">
              <span className="highlight-number">01</span>
              <div>
                <h3>Quality Selection</h3>
                <p>Vehicles selected with care.</p>
              </div>
            </div>

            <div className="about-highlight">
              <span className="highlight-number">02</span>
              <div>
                <h3>Clear Information</h3>
                <p>Know more before you decide.</p>
              </div>
            </div>

            <div className="about-highlight">
              <span className="highlight-number">03</span>
              <div>
                <h3>Personal Assistance</h3>
                <p>Support throughout your journey.</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right side: Image showcase */}
        <motion.div
          className="about-visual"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.9,
            delay: 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="about-image-placeholder">
            <span>OUR SHOWROOM</span>
          </div>

          <div className="about-image-caption">
            <span>YOUR JOURNEY STARTS HERE</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default AboutSection;
