import { useState } from "react";

const Navbar = ({ theme, darkMode, setDarkMode }) => {
  const [hovered, setHovered] = useState(null);

  const links = [
    "home",
    "about",
    "experience",
    "internship",
    "education",
    "contact",
  ];

  return (
    <nav
      style={{
        ...styles.nav,
        backgroundColor: theme.navbarBg,
        color: theme.text,
      }}
    >
      <div style={styles.inner}>

        <div
          style={{
            ...styles.logo,
            color: theme.accent,
          }}
        >
          Rohan Sarkar
        </div>

        <div style={styles.links}>
          {links.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              onMouseEnter={() => setHovered(item)}
              onMouseLeave={() => setHovered(null)}
              style={{
                ...styles.link,
                color:
                  hovered === item
                    ? theme.accent
                    : theme.text,
              }}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          ))}

          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              ...styles.toggle,
              backgroundColor: theme.accent,
              color: theme.background,
            }}
          >
            {darkMode ? "☀" : "🌙"}
          </button>
        </div>

      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "center",
    position: "fixed",
    width: "100%",
    top: 0,
    zIndex: 1000,
    backdropFilter: "blur(12px)",
    transition: "all 0.4s ease",
  },

  inner: {
    width: "90%",
    maxWidth: "1100px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 0",
  },

  logo: {
    fontWeight: "bold",
    fontSize: "18px",
  },

  links: {
    display: "flex",
    gap: "25px",
    alignItems: "center",
  },

  link: {
    textDecoration: "none",
    fontSize: "14px",
    transition: "color 0.3s ease",
    cursor: "pointer",
  },

  toggle: {
    padding: "6px 12px",
    cursor: "pointer",
    borderRadius: "6px",
    border: "none",
    fontSize: "14px",
    fontWeight: "600",
  },
};

export default Navbar;