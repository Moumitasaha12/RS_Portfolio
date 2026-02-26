import { motion } from "framer-motion";

const About = ({ theme }) => {
  return (
    <motion.section
      id="about"
      style={styles.section}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div
        style={{
          ...styles.container,
          backgroundColor: theme.cardBg,
          backdropFilter: "blur(8px)",
          borderRadius: "16px",
          padding: "50px",
        }}
      >
        {/* LEFT SIDE */}
        <div style={styles.left}>
          <h2
            style={{
              ...styles.heading,
              color: theme.accent,
            }}
          >
            About Me
          </h2>

          <p style={styles.summary}>
            Finance professional with experience in financial reporting,
            audit documentation, compliance review, and taxation processes.
            Experienced in working with international clients and ensuring
            regulatory accuracy in structured financial environments.
          </p>

          <p style={styles.summary}>
            Strong analytical mindset with attention to detail, focused on
            maintaining compliance standards and improving financial process
            efficiency through structured documentation and reporting.
          </p>
        </div>

        {/* RIGHT SIDE CARDS */}
        <div style={styles.right}>
          <div
            className="about-card"
            style={{ backgroundColor: theme.background }}
          >
            <h3>Professional Experience</h3>
            <p>Associate – PwC Acceleration Center</p>
          </div>

          <div
            className="about-card"
            style={{ backgroundColor: theme.background }}
          >
            <h3>Core Expertise</h3>
            <p>Audit, Compliance & Financial Documentation</p>
          </div>

          <div
            className="about-card"
            style={{ backgroundColor: theme.background }}
          >
            <h3>Technical Proficiency</h3>
            <p>MS Excel, Financial Reporting, Reconciliation</p>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

const styles = {
  section: {
    padding: "120px 0",
    display: "flex",
    justifyContent: "center",
  },

  container: {
    width: "90%",
    maxWidth: "1100px",
    display: "flex",
    gap: "60px",
    flexWrap: "wrap",
  },

  left: {
    flex: 1,
    minWidth: "300px",
  },

  right: {
    flex: 1,
    minWidth: "300px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  heading: {
    fontSize: "32px",
    marginBottom: "30px",
  },

  summary: {
    marginBottom: "20px",
    lineHeight: "1.7",
    opacity: 0.9,
  },
};

export default About;