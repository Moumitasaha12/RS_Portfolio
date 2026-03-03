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
import CoCurricular from "./components/CoCurricular";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  const theme = darkMode ? darkTheme : lightTheme;

  return (
    <div
      style={{
        backgroundColor: theme.background,
        color: theme.text,
        transition: "background-color 0.4s ease, color 0.4s ease",
        minHeight: "100vh",
        position: "relative",
      }}
    >
      {/* Animated Finance Background */}
      <FinanceBackground darkMode={darkMode} />

      {/* Navigation */}
      <Navbar
        theme={theme}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Main Content */}
      <main
        style={{
          position: "relative",
          zIndex: 1,
          marginTop: "80px",
        }}
      >
        <Hero theme={theme} />
        <About theme={theme} />
        <Experience theme={theme} />
        <Internship theme={theme} />
        <Education theme={theme} />
        <Certifications theme={theme} />
        <Skills theme={theme} />
        <CoCurricular theme={theme} />
        <Contact theme={theme} />
        <Footer theme={theme} />
      </main>
    </div>
  );
}

export default App;