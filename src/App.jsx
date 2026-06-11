import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsSection from './components/StatsSection';
import AboutSection from './components/AboutSection';
import MissionSection from './components/MissionSection';
import StepsSection from './components/StepsSection';
import ImpactSection from './components/ImpactSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    const loader = document.querySelector('.loader');
    const onScroll = () => {
      const nav = document.querySelector('.navbar');
      const backToTop = document.querySelector('.back-to-top');
      if (nav) nav.classList.toggle('sticky', window.scrollY > 10);
      if (backToTop) backToTop.classList.toggle('show', window.scrollY > 380);
      document.querySelectorAll('.reveal').forEach((item) => {
        if (item.getBoundingClientRect().top < window.innerHeight - 80) item.classList.add('visible');
      });
    };

    const timer = setTimeout(() => loader?.classList.add('hidden'), 450);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('load', onScroll);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('load', onScroll);
    };
  }, []);

  return (
    <>
      <div className="loader" aria-hidden="true"><div className="spinner"></div></div>
      <Navbar />
      <main>
        <Hero />
        <StatsSection />
        <AboutSection />
        <MissionSection />
        <StepsSection />
        <ImpactSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <button className="back-to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>
    </>
  );
}
