import { useEffect, useState } from 'react';
import { useSiteMotion } from './useSiteMotion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import TimelineSection from './components/TimelineSection';
import GallerySection from './components/GallerySection';
import PhysicsWeekSection from './components/PhysicsWeekSection';
import VideosSection from './components/VideosSection';
import LabSection from './components/LabSection';
import CertificatesSection from './components/CertificatesSection';
import SkillsSection from './components/SkillsSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

function App() {
  useSiteMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('nav-open', menuOpen);
  }, [menuOpen]);

  return (
    <>
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Hero />
        <AboutSection />
        <TimelineSection />
        <PhysicsWeekSection />
        <GallerySection />
        <VideosSection />
        <LabSection />
        <CertificatesSection />
        <SkillsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <FloatingActions />
      <Footer />
    </>
  );
}

export default App;
