import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RecruiterBanner from './components/RecruiterBanner';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Profiles from './components/Profiles';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-300">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Flow */}
      <main className="flex-grow">
        <Hero />
        <RecruiterBanner />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <Profiles />
        <Contact />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
