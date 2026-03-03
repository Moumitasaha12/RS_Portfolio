import { motion } from "framer-motion";

const Footer = ({ theme }) => {
  return (
    <motion.footer
      style={{
        ...styles.footer,
        backgroundColor: theme.cardBg,
        borderTop: `1px solid ${theme.border}`,
      }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div style={styles.container}>
        {/* Left Side */}
        <div>
          <h3 style={{ color: theme.accent, marginBottom: "6px" }}>
            Rohan Sarkar
          </h3>
          <p style={styles.tagline}>
            Finance Associate | Audit & Compliance | Financial Reporting
          </p>
        </div>

        {/* Right Side */}
        <div style={styles.links}>
          <a
            href="mailto:sarkarrohan3012@gmail.com"
            style={{ ...styles.link, color: theme.text }}
          >
            sarkarrohan3012@gmail.com
          </a>

          <a
            href="https://www.linkedin.com/in/rohan07-gbs"
            target="_blank"
            rel="noopener noreferrer"
            style={{ ...styles.link, color: theme.text }}
          >
            LinkedIn
          </a>
        </div>
      </div>

      {/* Bottom Line */}
      <div
        style={{
          ...styles.bottom,
          borderTop: `1px solid ${theme.border}`,
        }}
      >
        © {new Date().getFullYear()} Rohan Sarkar. All Rights Reserved.
      </div>
    </motion.footer>
  );
};

const styles = {
  footer: {
    marginTop: "80px",
    padding: "40px 0 20px 0",
  },

  container: {
    width: "90%",
    maxWidth: "1100px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "20px",
  },

  tagline: {
    fontSize: "14px",
    opacity: 0.7,
  },

  links: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    fontSize: "14px",
  },

  link: {
    textDecoration: "none",
    transition: "0.3s ease",
  },

  bottom: {
    marginTop: "30px",
    paddingTop: "15px",
    textAlign: "center",
    fontSize: "13px",
    opacity: 0.6,
  },
};

export default Footer;