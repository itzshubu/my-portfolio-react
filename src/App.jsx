import { useEffect } from "react";
import Navbar from "./Components/navbar";
import Herosection from "./Components/herosection";
import SKILLS from "./Components/skills/skills";
import AboutMe from "./Components/Aboutme";
import Experience from "./Components/Experience";
import Projects from "./Components/Projects/Projects";
import Headroom from "react-headroom";
import Contect from "./Components/Contect"
import Footer from "./Components/Footer"
import "./App.css";
import AOS from 'aos';
import 'aos/dist/aos.css';

function App() {
  useEffect(() =>{
    AOS.init({
      duration : 600,
      once : true,
      offset: 60,
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    })
  },[]);
  return (
    <div className="text-white bg-slate-950">
      <Headroom style={{ zIndex: 50 }}>
        <Navbar />
      </Headroom>
      <main>
        <Herosection />
        <AboutMe />
        <SKILLS />
        <Experience />
        <Projects/>
        <Contect/>
      </main>
      <Footer/>
    </div>
  );
}

export default App;
