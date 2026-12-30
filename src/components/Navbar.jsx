import { useEffect, useState } from 'react';
import { cvUrl, navItems } from '../data/site';

function Navbar({ menuOpen, setMenuOpen }) {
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
    <nav className={`site-nav ${scrolled || menuOpen ? 'is-solid' : ''}`} aria-label="أقسام الموقع">
      <div className="wrap nav-inner">
        <a href="#top" className="nav-brand" onClick={() => setMenuOpen(false)}>علاء صابر</a>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`} id="navLinks">
          {navItems.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>

        <a className="nav-cv" href={cvUrl} target="_blank" rel="noopener noreferrer">السيرة الذاتية</a>
        <button
          type="button"
          className="nav-toggle"
          aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
          aria-expanded={menuOpen}
          aria-controls="navLinks"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span /><span />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
