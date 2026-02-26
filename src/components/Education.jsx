import { motion } from "framer-motion";

const Education = ({ theme }) => {
  return (
    <motion.section
      id="education"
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
          padding: "40px",
        }}
      >
        <h2 style={{ ...styles.heading, color: theme.accent }}>
          Education
        </h2>

        <div style={styles.grid}>

          <EduCard
            logo="/GBS_Globsyn.logo_.jpg"
            title="MBA – Finance"
            institute="Globsyn Business School, Kolkata"
            year="2023 – 2025"
            score="CGPA: 6.54 / 10"
          />

          <EduCard
            logo="/icfailogo.jpg"
            title="B.Com (Honours)"
            institute="ICFAI University, Tripura"
            year="2020 – 2023"
            score="CGPA: 7.73 / 10"
          />

          <EduCard
            logo="/kvs.jpg"
            title="Higher Secondary"
            institute="Kendriya Vidyalaya, Kunjaban"
            year="2019 – 2020"
            score="77.20%"
          />

          <EduCard
            logo="/kvs.jpg"
            title="Secondary"
            institute="Kendriya Vidyalaya, Kunjaban"
            year="2018 – 2019"
            score="67.20%"
          />

        </div>
      </div>
    </motion.section>
  );
};

const EduCard = ({ logo, title, institute, year, score }) => {
  return (
    <div style={styles.card} className="edu-hover">
      <div style={styles.cardTop}>
        <img src={logo} alt="Institute Logo" style={styles.logo} />
        <h3 style={styles.title}>{title}</h3>
      </div>

      <p style={styles.meta}>{institute}</p>
      <p style={styles.meta}>{year}</p>
      <p style={styles.score}>{score}</p>
    </div>
  );
};

const styles = {
  section: {
    padding: "100px 0",
    display: "flex",
    justifyContent: "center",
  },

  container: {
    width: "90%",
    maxWidth: "1100px",
  },

  heading: {
    fontSize: "30px",
    marginBottom: "40px",
    textAlign: "center",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "25px",
  },

  card: {
    padding: "20px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.08)",
    transition: "all 0.3s ease",
    cursor: "pointer",
  },

  cardTop: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "10px",
  },

  logo: {
    width: "35px",
    height: "35px",
    objectFit: "contain",
  },

  title: {
    fontSize: "16px",
  },

  meta: {
    fontSize: "14px",
    opacity: 0.7,
    marginBottom: "4px",
  },

  score: {
    fontSize: "14px",
    fontWeight: "600",
    marginTop: "6px",
  },
};

export default Education;