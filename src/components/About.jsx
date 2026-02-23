const About = () => {
  return (
    <section id="about" style={styles.section}>
      <div style={styles.container}>
        
        {/* Left Side Content */}
        <div style={styles.left}>
          <h2 style={styles.heading}>About Me</h2>

          <p style={styles.summary}>
            Finance professional with experience in financial reporting, audit
            documentation, compliance review, and taxation processes.
            Experienced in working with international clients and ensuring
            regulatory accuracy in structured financial environments.
          </p>

          <p style={styles.summary}>
            Strong analytical mindset with attention to detail, focused on
            maintaining compliance standards and improving financial process
            efficiency through structured documentation and reporting.
          </p>
        </div>

        {/* Right Side Highlight Cards */}
        <div style={styles.right}>
          <div className="about-card">
            <h3 style={styles.cardTitle}>Professional Experience</h3>
            <p>Associate – PwC Acceleration Center</p>
          </div>

          <div className="about-card">
            <h3 style={styles.cardTitle}>Core Expertise</h3>
            <p>Audit, Compliance & Financial Documentation</p>
          </div>

          <div className="about-card">
            <h3 style={styles.cardTitle}>Technical Proficiency</h3>
            <p>MS Excel, Financial Reporting, Reconciliation</p>
          </div>
        </div>

      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: "100px 10%",
    backgroundColor: "#ffffff",
  },
  container: {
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
    marginBottom: "20px",
    color: "#0f172a",
  },
  summary: {
    fontSize: "17px",
    color: "#475569",
    marginBottom: "20px",
    lineHeight: "1.7",
  },
  cardTitle: {
    marginBottom: "8px",
    color: "#0f172a",
  },
};

export default About;
