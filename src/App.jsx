import { useState } from "react";
import { darkTheme, lightTheme } from "./theme";
import Navbar from "./components/Navbar";
import FinanceBackground from "./components/FinanceBackground";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Internship from "./components/Internship";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Skills from "./components/Skills";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  const theme = darkMode ? darkTheme : lightTheme;

  return (
    <div
      style={{
        backgroundColor: theme.background,
        color: theme.text,
        minHeight: "100vh",
        transition: "background-color 0.4s ease, color 0.4s ease",
      }}
    >
      {/* Animated Finance Background */}
      <FinanceBackground theme={theme} darkMode={darkMode} />

      {/* Navbar */}
      <Navbar
        theme={theme}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Main Content */}
      <main
        style={{
          marginTop: "80px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <Hero theme={theme} />
        <About theme={theme} />
        <Experience theme={theme} />
        <Internship theme={theme} />
        <Education theme={theme} />
        <Certifications theme={theme} />
        <Skills theme={theme} />
        <Achievements theme={theme} />
        <Contact theme={theme} />
      </main>
    </div>
  );
}

export default App;