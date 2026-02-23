const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>Rohan Sarkar</div>
      <div style={styles.links}>
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 10%",
    background: "#0f172a",
    color: "white",
    position: "fixed",
    width: "100%",
    top: 0,
    zIndex: 1000,
  },
  logo: {
    fontWeight: "bold",
    fontSize: "18px",
  },
  links: {
    display: "flex",
    gap: "20px",
  },
};

export default Navbar;
