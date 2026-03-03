import { motion } from "framer-motion";

const Internship = ({ theme }) => {
  return (
    <motion.section
      id="internship"
      style={styles.section}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div style={styles.container}>
        <h2 style={{ ...styles.heading, color: theme.accent }}>
          Internship
        </h2>

        <div
          className="intern-hover"
          style={{
            ...styles.card,
            backgroundColor: theme.cardBg,
            border: `1px solid ${theme.border}`,
            "--accent-color": theme.accent,
          }}
        >
          {/* Logo */}
          <div style={styles.logoWrapper}>
            <img
              src="/logos/Bajaj-Logo.png"
              alt="Internship Logo"
              style={styles.logo}
            />
          </div>

          {/* Content */}
          <div style={styles.content}>
            <h3 style={{ ...styles.role, color: theme.text }}>
              Finance / Accounts Intern
            </h3>

            <p style={styles.date}>2023</p>

            <ul style={styles.list}>
              <li>Financial documentation & structured reporting</li>
              <li>Ledger review & reconciliation support</li>
              <li>Taxation & compliance task assistance</li>
              <li>Prepared audit-ready summaries</li>
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

const styles = {
  section: {
    padding: "70px 0",
    display: "flex",
    justifyContent: "center",
  },

  container: {
    width: "90%",
    maxWidth: "900px",
  },

  heading: {
    fontSize: "26px",
    marginBottom: "25px",
    textAlign: "center",
  },

  card: {
    display: "flex",
    gap: "18px",
    padding: "18px",
    borderRadius: "12px",
    transition: "all 0.3s ease",
    alignItems: "flex-start",
  },

  logoWrapper: {
    minWidth: "55px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  logo: {
    width: "55px",
    height: "55px",
    objectFit: "contain",
  },

  content: {
    flex: 1,
  },

  role: {
    fontSize: "17px",
    marginBottom: "4px",
  },

  date: {
    fontSize: "13px",
    opacity: 0.7,
    marginBottom: "8px",
  },

  list: {
    fontSize: "14px",
    lineHeight: "1.6",
    margin: 0,
    paddingLeft: "18px",
  },
};

export default Internship;