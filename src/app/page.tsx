import Navbar from "../Components/Navbar";
import About from "../Sections/About";
import Contact from "../Sections/Contact";
import Experience from "../Sections/Experience";
import Hero from "../Sections/Hero";
import Projects from "../Sections/Projects";
import Skills from "../Sections/Skills";

export default function Home() {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}
