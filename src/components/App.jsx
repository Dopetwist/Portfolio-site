import { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Home from "./Home";
import About from "./About";
import Project from "./Project";
import Skill from "./Skill";
import Contact from "./Contact";
import BackToTop from "./BackToTop";
import Slider from "./Slider.jsx";
import Experience from "./Experience.jsx";
import Approach from "./Approach.jsx";
import WhatIBring from "./WhatIBring.jsx";


function App() {

  // Store theme to localStorage
    const [ lightTheme, setLightTheme ] = useState(() => {
        const savedTheme = localStorage.getItem("theme");
        return savedTheme === "light";
    });

    useEffect(() => {
        if (lightTheme) {
            document.documentElement.classList.add("light-mode");
            localStorage.setItem("theme", "light");
        } else {
            document.documentElement.classList.remove("light-mode");
            localStorage.setItem("theme", "dark");
        }

    }, [lightTheme]);

  useEffect(() => {
    const handleScroll = () => {
      document.getElementById("header")?.classList.toggle("scrolled", window.scrollY > 0);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <BackToTop />
      <Header 
        lightTheme={lightTheme} 
        setLightTheme={setLightTheme} 
      />

      <main id="main-content" className="main-content">
        <Home />
        <Slider />
        <About />
        <Skill />
        <Project />
        <Experience />
        <Approach />
        <WhatIBring />
        <Contact />
      </main>
      
      <Footer 
        lightTheme={lightTheme} 
        setLightTheme={setLightTheme}
      />
    </>
  )
}

export default App;
