import {
  FaChartLine,
  FaBalanceScale,
  FaFileInvoiceDollar,
  FaFileAlt,
  FaMicrosoft,
} from "react-icons/fa";

const Skills = ({ theme }) => {
  return (
    <section id="skills" style={styles.section}>
      <h2
        style={{
          ...styles.heading,
          color: theme.accent,
        }}
      >
        Core Skills
      </h2>

      <div style={styles.grid}>
        <SkillCard
          theme={theme}
          icon={<FaFileInvoiceDollar size={30} />}
          title="Accounting"
          desc="Financial recording, reconciliation & ledger management"
        />

        <SkillCard
          theme={theme}
          icon={<FaBalanceScale size={30} />}
          title="Taxation"
          desc="GST concepts, compliance & documentation"
        />

        <SkillCard
          theme={theme}
          icon={<FaChartLine size={30} />}
          title="Financial Reporting"
          desc="Structured reporting & audit documentation"
        />

        <SkillCard
          theme={theme}
          icon={<FaFileAlt size={30} />}
          title="Audit & Compliance"
          desc="SOC1, SOC2 summaries & regulatory review"
        />

        <SkillCard
          theme={theme}
          icon={<FaMicrosoft size={30} />}
          title="MS Excel"
          desc="Advanced formulas, reporting & data analysis"
        />
      </div>
    </section>
  );
};

const SkillCard = ({ icon, title, desc, theme }) => {
  return (
    <div
      className="skill-card"
      style={{ backgroundColor: theme.cardBg }}
    >
      <div
        style={{
          ...styles.icon,
          color: theme.accent,
        }}
      >
        {icon}
      </div>

      <h3 style={styles.cardTitle}>{title}</h3>
      <p style={styles.cardDesc}>{desc}</p>
    </div>
  );
};

const styles = {
  section: {
    padding: "100px 10%",
  },
  heading: {
    fontSize: "32px",
    marginBottom: "50px",
    textAlign: "center",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "30px",
  },
  icon: {
    marginBottom: "15px",
  },
  cardTitle: {
    marginBottom: "10px",
  },
  cardDesc: {
    fontSize: "14px",
    opacity: 0.8,
  },
};

export default Skills;