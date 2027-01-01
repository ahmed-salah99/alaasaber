import { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { cvUrl, navItems } from '../data/site';
import { useLang } from '../i18n';

function Navbar({ menuOpen, setMenuOpen }) {
  const { t, toggle } = useLang();
  const { scrollYProgress } = useScroll();
  const [active, setActive] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 20);
      const line = window.innerHeight * 0.35;
      let current = null;
      navItems.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= line) current = id;
      });
      setActive(current);
    };
    const queue = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => event.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen, setMenuOpen]);

  return (
    <motion.nav layoutRoot className={`site-nav ${scrolled || menuOpen ? 'is-solid' : ''}`} aria-label={t('أقسام الموقع', 'Site sections')}>
      <div className="wrap nav-inner">
        <a href="#top" className="nav-brand" onClick={() => setMenuOpen(false)}>{t('علاء صابر', 'Alaa Saber')}</a>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`} id="navLinks">
          {navItems.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {t(label)}
              {active === id && <motion.i layoutId="nav-mark" className="nav-mark" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
            </a>
          ))}
        </div>

        <button type="button" className="nav-lang" lang={t('en', 'ar')} onClick={toggle}>
          {t('English', 'العربية')}
        </button>
        <a className="nav-cv" href={cvUrl} target="_blank" rel="noopener noreferrer">{t(<>السيرة<span> الذاتية</span></>, 'CV')}</a>
        <button
          type="button"
          className="nav-toggle"
          aria-label={menuOpen ? t('إغلاق القائمة', 'Close menu') : t('فتح القائمة', 'Open menu')}
          aria-expanded={menuOpen}
          aria-controls="navLinks"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span /><span />
        </button>
      </div>
      <motion.span className="nav-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
    </motion.nav>
  );
}

export default Navbar;
