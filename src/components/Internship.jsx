const Internship = ({ theme }) => {
  return (
    <section id="internship" style={styles.section}>
      <h2
        style={{
          ...styles.heading,
          color: theme.accent,
        }}
      >
        Internship
      </h2>

      <div
        className="intern-card"
        style={{ backgroundColor: theme.cardBg }}
      >
        <h3>Finance / Accounts Intern</h3>

        <p style={styles.meta}>2022 – 2023</p>

        <ul style={styles.list}>
          <li>Assisted in financial documentation and reporting</li>
          <li>Supported reconciliation and ledger review</li>
          <li>Worked on taxation and compliance-related tasks</li>
          <li>Prepared structured financial summaries</li>
        </ul>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: "100px 10%",
  },
  heading: {
    fontSize: "32px",
    marginBottom: "40px",
    textAlign: "center",
  },
  meta: {
    marginBottom: "12px",
    opacity: 0.7,
  },
  list: {
    lineHeight: "1.8",
    paddingLeft: "20px",
  },
};

export default Internship;