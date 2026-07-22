import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Certificates from "./components/Certifications/Certificates";
import Timeline from "./components/Timeline/Timeline";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import BackgroundParticles from "./components/BackgroundParticles";

function App() {
  return (
    <div className="bg-slate-950">
      <BackgroundParticles />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Certificates />
      <Timeline />
      <Contact />
      <Footer />
      
    </div>
  );
}

export default App;