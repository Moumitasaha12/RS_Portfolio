import { motion } from "framer-motion";

const Experience = ({ theme }) => {
  return (
    <motion.section
      id="experience"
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
        <h2 style={{ ...styles.heading, color: theme.accent }}>
          Professional Experience
        </h2>

        <div style={styles.card}>
          <div style={styles.logoWrapper}>
            <img
              src="/pwc_acs_ilogo.jpeg"
              alt="PwC Logo"
              style={styles.logo}
            />
          </div>

          <div style={styles.content}>
            <h3>Associate – PwC Acceleration Center</h3>
            <p style={styles.meta}>Kolkata, India</p>
            <p style={styles.meta}>Oct 2025 – Apr 2026</p>

            <ul style={styles.list}>
              <li>
                Analyzed and summarized SOC 1 & SOC 2 reports for 100+ U.S. and Canada-based clients supporting audit and compliance requirements.
              </li>
              <li>
                Reviewed and managed CRFS documentation ensuring regulatory accuracy and adherence to internal control standards.
              </li>
              <li>
                Coordinated with cross-functional teams to meet strict reporting deadlines in assurance engagements.
              </li>
              <li>
                Maintained high standards of data confidentiality and compliance with firm policies.
              </li>
            </ul>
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
  },

  heading: {
    fontSize: "32px",
    marginBottom: "40px",
    textAlign: "center",
  },

  card: {
    display: "flex",
    gap: "30px",
    flexWrap: "wrap",
    alignItems: "flex-start",
  },

  logoWrapper: {
    minWidth: "120px",
  },

  logo: {
    width: "100px",
    objectFit: "contain",
  },

  content: {
    flex: 1,
    minWidth: "280px",
  },

  meta: {
    fontSize: "14px",
    opacity: 0.7,
    marginBottom: "6px",
  },

  list: {
    marginTop: "15px",
    lineHeight: "1.8",
  },
};

export default Experience;