import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang } from '../i18n';

gsap.registerPlugin(ScrollTrigger);

const TILT = -14 * (Math.PI / 180);

// الأرض وقمرها يدوران حول الصورة: يمران أمامها ثم يختفيان خلفها
function OrbitPhoto() {
  const { t } = useLang();
  const frameRef = useRef(null);
  const earthRef = useRef(null);
  const moonRef = useRef(null);

  useEffect(() => {
    const frame = frameRef.current;
    const earth = earthRef.current;
    const moon = moonRef.current;
    let rx = 0;
    let ry = 0;
    const measure = () => {
      rx = frame.offsetWidth * 0.56;
      ry = frame.offsetWidth * 0.17;
    };
    const place = (angle) => {
      const ex = Math.cos(angle) * rx;
      const ey = Math.sin(angle) * ry;
      const x = ex * Math.cos(TILT) - ey * Math.sin(TILT);
      const y = ex * Math.sin(TILT) + ey * Math.cos(TILT);
      const depth = Math.sin(angle); // موجب = أقرب إلينا
      gsap.set(earth, { x, y, scale: 0.86 + depth * 0.22, zIndex: depth > 0 ? 3 : 0 });
      const phase = angle * 5;
      gsap.set(moon, { x: Math.cos(phase) * 42, y: Math.sin(phase) * 13, zIndex: Math.sin(phase) > 0 ? 1 : -1 });
    };
    measure();
    place(0.9);
    const sizes = new ResizeObserver(measure);
    sizes.observe(frame);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => sizes.disconnect();

    const context = gsap.context(() => {
      const orbit = { angle: 0.9 };
      const spin = gsap.to(orbit, { angle: 0.9 + Math.PI * 2, duration: 16, ease: 'none', repeat: -1, paused: true, onUpdate: () => place(orbit.angle) });
      ScrollTrigger.create({ trigger: frame, start: 'top bottom', end: 'bottom top', onToggle: ({ isActive }) => spin.paused(!isActive) });
      gsap.from(frame.querySelector('img'), {
        clipPath: 'circle(0% at 50% 45%)',
        duration: 1.3,
        ease: 'power3.inOut',
        scrollTrigger: { trigger: frame, start: 'top 75%', once: true },
      });
    }, frame);
    return () => {
      sizes.disconnect();
      context.revert();
    };
  }, []);

  const ring = <svg viewBox="-100 -60 200 120" aria-hidden="true"><ellipse rx="100" ry="30.4" transform="rotate(-14)" pathLength="100" /></svg>;
  return (
    <figure className="about-photo">
      <div className="orbit" ref={frameRef}>
        <div className="orbit-ring is-back">{ring}</div>
        <img src="/images/orrery.jpg" width="1050" height="1400" loading="lazy" alt={t('الأستاذ علاء يشرح لطالب نموذج الشمس والأرض والقمر', 'Alaa explaining a model of the Sun, Earth and Moon to a student')} />
        <div className="orbit-ring is-front">{ring}</div>
        <div className="orbit-earth" ref={earthRef} aria-hidden="true"><i ref={moonRef} /><b /></div>
      </div>
      <figcaption>{t('نموذج الشمس والأرض والقمر، داخل الفصل', 'A model of the Sun, Earth and Moon, in the classroom')}</figcaption>
    </figure>
  );
}

export default OrbitPhoto;
