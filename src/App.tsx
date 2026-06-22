import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Internships from './components/Internships';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Loader from './components/Loader';
import ParticleCanvas from './components/ParticleCanvas';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (loading) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
    );
    const elements = document.querySelectorAll(
      '.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children'
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [loading]);

  return (
    <>
      {loading && <Loader />}
      <div
        className={`relative min-h-screen bg-[#030712] transition-opacity duration-700 ${
          loading ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="noise" />
        <ParticleCanvas />
        <CustomCursor />
        <ScrollProgress />

        {/* Ambient orbs */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          <div
            className="glow-orb w-[600px] h-[600px] opacity-[0.06]"
            style={{ background: 'radial-gradient(circle, #0066ff, transparent)', top: '-100px', right: '-100px' }}
          />
          <div
            className="glow-orb w-[500px] h-[500px] opacity-[0.05]"
            style={{ background: 'radial-gradient(circle, #00d4ff, transparent)', bottom: '20%', left: '-100px' }}
          />
          <div
            className="glow-orb w-[400px] h-[400px] opacity-[0.04]"
            style={{ background: 'radial-gradient(circle, #7c3aed, transparent)', top: '50%', right: '30%' }}
          />
        </div>

        <div className="relative z-10">
          <Navbar scrollY={scrollY} />
          <Hero />
          <About />
          <Skills />
          <Education />
          <Internships />
          <Projects />
          <Certifications />
          <Achievements />
          <Resume />
          <Contact />
          <Footer />
        </div>

        {/* Back to top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`back-to-top ${scrollY > 500 ? 'visible' : ''}`}
          aria-label="Back to top"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </button>
      </div>
    </>
  );
}
