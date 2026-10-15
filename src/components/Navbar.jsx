import { useEffect, useState } from 'react';

const navItems = [
  { href: '#about', label: 'نبذة' },
  { href: '#timeline', label: 'المسيرة' },
  { href: '#gallery', label: 'المعرض' },
  { href: '#videos', label: 'فيديوهات' },
  { href: '#certs', label: 'الشهادات' },
  { href: '#skills', label: 'المهارات' },
  { href: '#testimonials', label: 'آراء الطلاب' },
  { href: '#contact', label: 'تواصل' },
];

function Navbar({ menuOpen, setMenuOpen }) {
  const [activeHref, setActiveHref] = useState('#top');

  useEffect(() => {
    const updateActiveSection = () => {
      const nav = document.getElementById('siteNav');
      const marker = window.scrollY + (nav?.offsetHeight ?? 64) + 24;
      let currentHref = '#top';

      navItems.forEach((item) => {
        const section = document.querySelector(item.href);
        if (section && section.offsetTop <= marker) currentHref = item.href;
      });

      setActiveHref(currentHref);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  return (
    <nav className={`site-nav ${menuOpen ? 'menu-open' : ''}`} id="siteNav">
      <div className="wrap nav-inner">
        <a href="#top" className="nav-brand" onClick={() => setActiveHref('#top')}>
          <span>علاء صابر</span>
          <img className="nav-brand-icon" src="/images/physics-atom.svg" alt="" aria-hidden="true" />
        </a>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={activeHref === item.href ? 'active' : undefined}
              aria-current={activeHref === item.href ? 'location' : undefined}
              onClick={() => {
                setActiveHref(item.href);
                setMenuOpen(false);
              }}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <a  className="nav-cv" href="/images/cv.pdf" target="_blank" rel="noopener noreferrer">
            السيرة الذاتية
          </a>
          <button
            type="button"
            className={`nav-toggle ${menuOpen ? 'active' : ''}`}
            aria-label="فتح القائمة أو إغلاقها"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
