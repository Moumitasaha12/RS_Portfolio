const Achievements = ({ theme }) => {
  return (
    <section id="achievements" style={styles.section}>
      <h2
        style={{
          ...styles.heading,
          color: theme.accent,
        }}
      >
        Achievements
      </h2>

      <div style={styles.grid}>
        <div
          className="ach-card"
          style={{ backgroundColor: theme.cardBg }}
        >
          <h3>Academic Excellence</h3>
          <p>
            Maintained consistent performance in finance subjects.
          </p>
        </div>

        <div
          className="ach-card"
          style={{ backgroundColor: theme.cardBg }}
        >
          <h3>Process Improvement</h3>
          <p>
            Improved documentation accuracy during audit tasks.
          </p>
        </div>

        <div
          className="ach-card"
          style={{ backgroundColor: theme.cardBg }}
        >
          <h3>Client Support Recognition</h3>
          <p>
            Recognized for structured reporting and compliance accuracy.
          </p>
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

export default Achievements;