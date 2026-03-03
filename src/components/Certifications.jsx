import { motion } from "framer-motion";

const Certifications = ({ theme }) => {
  const certificates = [
    {
      logo: "/logos/pwc_acs_ilogo.jpeg",
      title: "PwC Launchpad Programme",
      issuer: "PwC",
      date: "24 May 2024",
      file: "/certificates/pwc_lp.jpeg",
    },
    {
      logo: "/logos/NISM.png",
      title: "NISM VA",
      issuer: "NISM",
      date: "30 Nov 2024",
      file: "/certificates/3076492_unlocked.pdf",
    },
    {
      logo: "/logos/unitar.jpg",
      title: "Introduction to Green Economy",
      issuer: "UNITAR",
      date: "27 July 2025",
      file: "/certificates/Certificate_of_Completion (4)Unitar.pdf",
    },
    {
      logo: "/logos/unitar.jpg",
      title: "Scaling Climate Finance",
      issuer: "UNITAR",
      date: "21 July 2025",
      file: "/certificates/unitar.pdf",
    },
    {
      logo: "/logos/Microsoft_logo.png",
      title: "Excel Essential Training",
      issuer: "Microsoft",
      date: "25 Feb 2025",
      file: "/certificates/MSExcel.pdf",
    },
  ];

  return (
    <motion.section
      id="certifications"
      style={styles.section}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        ease: [0.25, 0.8, 0.25, 1],
      }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <div style={styles.container}>
        <h2 style={{ ...styles.heading, color: theme.accent }}>
          Certifications
        </h2>

        <div style={styles.grid}>
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              viewport={{ once: true }}
            >
              <CertCard {...cert} theme={theme} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

const CertCard = ({ theme, logo, title, issuer, date, file }) => {
  return (
    <div
      className="cert-hover-accent"
      style={{
        ...styles.card,
        backgroundColor: theme.cardBg,
        border: `1px solid ${theme.border}`,
        "--accent-color": theme.accent,
      }}
    >
      <img src={logo} alt="issuer" style={styles.logo} />

      <h3 style={styles.title}>{title}</h3>

      <p style={styles.meta}>
        {issuer} • {date}
      </p>

      <a
        href={file}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          ...styles.link,
          color: theme.accent,
        }}
      >
        View
      </a>
    </div>
  );
};

const styles = {
  section: {
    padding: "85px 0",
    display: "flex",
    justifyContent: "center",
  },

  container: {
    width: "90%",
    maxWidth: "1050px",
  },

  heading: {
    fontSize: "26px",
    marginBottom: "28px",
    textAlign: "center",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "16px",
  },

  card: {
    padding: "14px",
    borderRadius: "10px",
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    position: "relative",
    overflow: "hidden",
    transition: "all 0.3s ease",
  },

  logo: {
    width: "40px",
    height: "40px",
    objectFit: "contain",
    marginBottom: "6px",
  },

  title: {
    fontSize: "14px",
  },

  meta: {
    fontSize: "12px",
    opacity: 0.75,
  },

  link: {
    marginTop: "6px",
    fontSize: "12px",
    fontWeight: "600",
    textDecoration: "none",
    borderBottom: "1px solid currentColor",
    width: "fit-content",
  },
};

export default Certifications;