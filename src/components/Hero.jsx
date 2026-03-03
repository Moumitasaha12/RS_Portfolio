import { useEffect, useState } from "react";

const Hero = ({ theme }) => {
  const roles = [
    "Finance Associate",
    "Accounting",
    "Taxation",
    "Audit & Compliance",
  ];

  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimate(false);

      setTimeout(() => {
        setIndex((prev) => (prev + 1) % roles.length);
        setAnimate(true);
      }, 400);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" style={styles.section}>
      <div style={styles.container}>

        {/* LEFT SIDE */}
        <div style={styles.left}>
          <h1 style={{ ...styles.name, color: theme.accent }}>
            Rohan Sarkar
          </h1>

          <div style={styles.roleContainer}>
            <p
              style={{
                ...styles.title,
                color: theme.text,
                transform: animate
                  ? "translateY(0)"
                  : "translateY(15px)",
                opacity: animate ? 1 : 0,
                transition: "all 0.4s ease",
              }}
            >
              {roles[index]}
            </p>
          </div>

          {/* Buttons */}
          <div style={styles.buttons}>
            <a
              href="/ROHAN RESUME.pdf"
              style={{
                ...styles.primaryBtn,
                backgroundColor: theme.accent,
                color: theme.background,
              }}
            >
              My Resume
            </a>

            <a
              href="https://www.linkedin.com/in/rohan07-gbs"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                ...styles.secondaryBtn,
                border: `1px solid ${theme.accent}`,
                color: theme.accent,
              }}
            >
              LinkedIn
            </a>
          </div>

          {/* Contact Info BELOW BUTTONS */}
          <div style={styles.contactInfo}>
            <p>
              📧{" "}
              <a
                href="mailto:sarkarrohan3012@gmail.com"
                style={{
                  color: theme.accent,
                  textDecoration: "none",
                  fontWeight: "500",
                }}
              >
                sarkarrohan3012@gmail.com
              </a>
            </p>

            <p>📱 +91 9362137140</p>
          </div>
        </div>

        {/* RIGHT SIDE IMAGE ONLY */}
        <div style={styles.right}>
          <div
            style={{
              ...styles.imageWrapper,
              border: `4px solid ${theme.accent}`,
            }}
          >
            {/* Glow */}
            <div
              style={{
                ...styles.glow,
                background: theme.glow,
              }}
            ></div>

            <img
              src="/ROHAN IMG.jpg"
              alt="Rohan Sarkar"
              style={styles.image}
            />
          </div>
        </div>

      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: "120px 20px",
    display: "flex",
    justifyContent: "center",
  },

  container: {
    width: "100%",
    maxWidth: "1100px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "40px",
  },

  left: {
    flex: "1 1 500px",
    minWidth: "280px",
  },

  right: {
    flex: "1 1 350px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  name: {
    fontSize: "clamp(32px, 6vw, 52px)",
    fontWeight: "700",
    marginBottom: "10px",
  },

  roleContainer: {
    height: "50px",
    display: "flex",
    alignItems: "center",
    marginBottom: "20px",
  },

  title: {
    fontSize: "clamp(16px, 3vw, 22px)",
    lineHeight: "1.6",
  },

  buttons: {
    marginTop: "20px",
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
  },

  primaryBtn: {
    padding: "10px 20px",
    textDecoration: "none",
    borderRadius: "6px",
    fontWeight: "600",
  },

  secondaryBtn: {
    padding: "10px 20px",
    textDecoration: "none",
    borderRadius: "6px",
    fontWeight: "600",
  },

  imageWrapper: {
    position: "relative",
    width: "clamp(180px, 40vw, 280px)",
    height: "clamp(180px, 40vw, 280px)",
    borderRadius: "50%",
    overflow: "hidden",
  },

  glow: {
    position: "absolute",
    width: "120%",
    height: "120%",
    top: "-10%",
    left: "-10%",
    borderRadius: "50%",
    filter: "blur(60px)",
    opacity: 0.2,
    zIndex: 0,
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  heroContact: {
    marginTop: "20px",
    textAlign: "center",
    fontSize: "14px",
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    opacity: 0.9,
  },
};

export default Hero;