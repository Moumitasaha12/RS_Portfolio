const Certifications = ({ theme }) => {
  return (
    <section id="certifications" style={styles.section}>
      <h2
        style={{
          ...styles.heading,
          color: theme.accent,
        }}
      >
        Certifications
      </h2>

      <div style={styles.grid}>
        <div
          className="cert-card"
          style={{ backgroundColor: theme.cardBg }}
        >
          <h3>Certification in Accounting & Finance</h3>
          <p>Issued by: (Add Institute Name)</p>
          <p>Year: 2023</p>
        </div>

        <div
          className="cert-card"
          style={{ backgroundColor: theme.cardBg }}
        >
          <h3>GST / Taxation Certification</h3>
          <p>Issued by: (Add Institute Name)</p>
          <p>Year: 2022</p>
        </div>

        <div
          className="cert-card"
          style={{ backgroundColor: theme.cardBg }}
        >
          <h3>Advanced MS Excel Certification</h3>
          <p>Issued by: (Add Institute Name)</p>
          <p>Year: 2023</p>
        </div>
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
    marginBottom: "50px",
    textAlign: "center",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "30px",
  },
};

export default Certifications;