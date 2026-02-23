import { FaChartLine, FaBalanceScale, FaFileInvoiceDollar, FaFileAlt, FaMicrosoft } from "react-icons/fa";

const Skills = () => {
  return (
    <section id="skills" style={styles.section}>
      <h2 style={styles.heading}>Core Skills</h2>

      <div style={styles.grid}>
        <SkillCard 
          icon={<FaFileInvoiceDollar size={30} />}
          title="Accounting"
          desc="Financial recording, reconciliation & ledger management"
        />

        <SkillCard 
          icon={<FaBalanceScale size={30} />}
          title="Taxation"
          desc="GST concepts, compliance & documentation"
        />

        <SkillCard 
          icon={<FaChartLine size={30} />}
          title="Financial Reporting"
          desc="Structured reporting & audit documentation"
        />

        <SkillCard 
          icon={<FaFileAlt size={30} />}
          title="Audit & Compliance"
          desc="SOC1, SOC2 summaries & regulatory review"
        />

        <SkillCard 
          icon={<FaMicrosoft size={30} />}
          title="MS Excel"
          desc="Advanced formulas, reporting & data analysis"
        />
      </div>
    </section>
  );
};

const SkillCard = ({ icon, title, desc }) => {
  return (
    <div className="skill-card">
      <div style={styles.icon}>{icon}</div>
      <h3 style={styles.cardTitle}>{title}</h3>
      <p style={styles.cardDesc}>{desc}</p>
    </div>
  );
};

const styles = {
  section: {
    padding: "100px 10%",
    backgroundColor: "#f5f7fa",
  },
  heading: {
    fontSize: "32px",
    marginBottom: "50px",
    color: "#0f172a",
    textAlign: "center",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "30px",
  },
  icon: {
    marginBottom: "15px",
    color: "#0f172a",
  },
  cardTitle: {
    marginBottom: "10px",
    color: "#0f172a",
  },
  cardDesc: {
    color: "#475569",
    fontSize: "14px",
  },
};

export default Skills;
