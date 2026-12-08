import Hero from './sections/Hero';
import About from './sections/About';
import ServicesFromMe from './sections/ServicesFromMe';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Contact from './sections/Contact';
import NeuralBackground from './components/NeuralBackground';
import SectionNav from './components/SectionNav';
import ScrollToEndButton from './components/ScrollToEndButton';
import './App.css';

function App() {
  return (
    <div className="relative min-h-screen bg-[#050505] overflow-x-hidden">
      <NeuralBackground />
      <SectionNav />
      <ScrollToEndButton />

      <main className="relative z-10">
        <Hero />
        <About />
        <ServicesFromMe />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

export default App;
