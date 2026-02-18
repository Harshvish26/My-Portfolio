
'use client';

import Hero from './components/Hero';
import Navigation from './components/Navigation';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Qualifications from './components/Qualifications';
import Experience from './components/Experience';
import Quotes from './components/Quotes';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Qualifications />
      <Experience />
      <Quotes />
      <Contact />
      <Footer />
    </div>
  );
}
