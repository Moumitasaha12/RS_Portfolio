import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Navbar />
      <div style={{ marginTop: "80px" }}>
        <Hero />
        <About />
	<Skills />
	<Contact />
      </div>
    </>
  );
}

export default App;
