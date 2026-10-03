import { useEffect, useState } from 'react';
import WhatsApp from '@mui/icons-material/WhatsApp';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import TimelineSection from './components/TimelineSection';
import GallerySection from './components/GallerySection';
import VideosSection from './components/VideosSection';
import CertificatesSection from './components/CertificatesSection';
import SkillsSection from './components/SkillsSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('nav-open', menuOpen);
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => {
      const nav = document.getElementById('siteNav');
      const y = window.scrollY || document.documentElement.scrollTop;
      if (nav) nav.classList.toggle('scrolled', y > 20);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-stagger');

    const setRevealDirection = (element) => {
      const rect = element.getBoundingClientRect();
      const offset = rect.left + rect.width / 2 - window.innerWidth / 2;
      const threshold = window.innerWidth * 0.12;
      element.dataset.revealFrom =
        offset > threshold ? 'right' : offset < -threshold ? 'left' : 'bottom';
    };

    els.forEach((element) => {
      if (element.classList.contains('reveal-stagger')) {
        Array.from(element.children).forEach(setRevealDirection);
      } else {
        setRevealDirection(element);
      }
    });

    if (!('IntersectionObserver' in window) || !els.length) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px 160px 0px' },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <main>
        <Hero />
        <AboutSection />
        <TimelineSection />
        <GallerySection />
        <VideosSection />
        <CertificatesSection />
        <SkillsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>

      <a
        href="https://wa.me/966599848952"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp"
        aria-label="تواصل عبر واتساب"
      >
        <WhatsApp fontSize="small" aria-hidden="true" />
      </a>

      <BackToTop />
      <Footer />
    </>
  );
}

export default App;
