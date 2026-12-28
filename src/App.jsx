import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Technology } from "./components/Technology";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { ScrollProgress } from "./components/ScrollProgress";

function App() {
  return (
    <div className="relative min-h-screen bg-ink-950 font-body text-neutral-200 antialiased">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-mesh" />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Technology />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}




export default App;
