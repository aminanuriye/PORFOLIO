import React from "react";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Components/Home";
import About from "./Components/About";
import SkillsHobbies from "./Components/Skills";
import Projects from "./Components/Projects";
import Contact from "./Components/Contact";

function App() {
  return (
    <div className="relative min-h-screen">
      {/* ✅ Navbar always at top */}
      <Navbar />

      {/* ✅ Main sections */}
      <main className="pt-16">
        <Home />
        <About />
        <SkillsHobbies />
        <Projects />
        <Contact />
      </main>

      {/* ✅ Footer always at bottom */}
      <Footer />
    </div>
  );
}

export default App;
