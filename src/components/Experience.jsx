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
          Experience
        </h2>

        <div style={styles.expCard}>

          {/* LOGO */}
          <div style={styles.logoWrapper}>
            <img
              src="/pwc_acs_ilogo.jpeg"
              alt="PwC Logo"
              style={styles.logo}
            />
          </div>

          {/* CONTENT */}
          <div style={styles.content}>
            <h3>Associate – PwC Acceleration Center</h3>
            <p style={styles.date}>2023 – Present</p>

            <ul style={styles.list}>
              <li>Prepared and summarized SOC1 & SOC2 reports for US-based clients</li>
              <li>Reviewed compliance documentation ensuring regulatory accuracy</li>
              <li>Handled CRFS documentation and financial reconciliation</li>
              <li>Maintained structured audit reporting standards</li>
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
  },

  expCard: {
    display: "flex",
    gap: "30px",
    alignItems: "flex-start",
    flexWrap: "wrap",
  },

  logoWrapper: {
    minWidth: "120px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    width: "100px",
    objectFit: "contain",
  },

  content: {
    flex: 1,
    minWidth: "300px",
  },

  date: {
    marginBottom: "15px",
    opacity: 0.7,
  },

  list: {
    lineHeight: "1.8",
  },
};

export default Experience;