import { motion } from "motion/react";

import "./WhyChooseUs.css";

const features = [
  {
    number: "01",
    icon: "◈",
    title: "Quality Cars",
    description:
      "Explore a carefully selected collection of pre-owned vehicles to suit your needs.",
  },
  {
    number: "02",
    icon: "₹",
    title: "Transparent Pricing",
    description:
      "Get clear vehicle details and straightforward pricing before making your decision.",
  },
  {
    number: "03",
    icon: "↗",
    title: "Personal Assistance",
    description:
      "Get support from our team while exploring vehicles and planning your purchase.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function WhyChooseUs() {
  return (
    <section className="why-section">
      <div className="why-container">
        <motion.div
          className="why-header"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="why-eyebrow">THE DIFFERENCE</span>
          <h2 className="why-title">Why Choose Us?</h2>
          <p className="why-description">
            Making your car-buying experience simple, transparent and
            convenient.
          </p>
        </motion.div>

        <motion.div
          className="why-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature) => (
            <motion.article
              key={feature.number}
              className="why-card"
              variants={cardVariants}
              whileHover={{
                y: -5,
                transition: { duration: 0.25 },
              }}
            >
              <span className="why-number">{feature.number}</span>

              <div className="why-icon">{feature.icon}</div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
