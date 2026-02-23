import { useEffect, useState } from "react";

const Hero = () => {
  const roles = [
    "Finance Associate",
    "Accounting",
    "Taxation",
    "Audit & Compliance"
  ];

  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimate(false); // start slide out

      setTimeout(() => {
        setIndex((prev) => (prev + 1) % roles.length);
        setAnimate(true); // slide in new text
      }, 500); // match animation duration

    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section style={styles.hero}>
      <h1 style={styles.name}>Rohan Sarkar</h1>

      <div style={styles.roleContainer}>
        <p
          style={{
            ...styles.title,
            transform: animate ? "translateX(0)" : "translateX(-40px)",
            opacity: animate ? 1 : 0,
            transition: "all 0.5s ease"
          }}
        >
          {roles[index]}
        </p>
      </div>

      <div style={styles.buttons}>
        <a href="/resume.pdf" style={styles.primaryBtn}>
          Download Resume
        </a>

        <a
          href="https://www.linkedin.com/in/rohan07-gbs"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.secondaryBtn}
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
};

const styles = {
  hero: {
    height: "90vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f7fa",
    textAlign: "center",
  },
  name: {
    fontSize: "48px",
    fontWeight: "700",
    color: "#0f172a",
  },
  roleContainer: {
    height: "40px",
    overflow: "hidden",
    marginTop: "10px"
  },
  title: {
    fontSize: "22px",
    color: "#475569",
  },
  buttons: {
    marginTop: "30px",
    display: "flex",
    gap: "20px",
  },
  primaryBtn: {
    padding: "12px 24px",
    backgroundColor: "#0f172a",
    color: "white",
    textDecoration: "none",
    borderRadius: "6px",
  },
  secondaryBtn: {
    padding: "12px 24px",
    border: "1px solid #0f172a",
    color: "#0f172a",
    textDecoration: "none",
    borderRadius: "6px",
  },
};

export default Hero;
