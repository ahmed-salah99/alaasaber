import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { WhatsAppIcon } from './Icons';
import { whatsappUrl } from '../data/site';
import { useLang } from '../i18n';
import { useMagnet } from '../pointerMotion';

gsap.registerPlugin(SplitText);

const launches = [
  { count: 1, label: ['كرة', 'One ball'] },
  { count: 2, label: ['كرتان', 'Two balls'] },
  { count: 3, label: ['ثلاث كرات', 'Three balls'] },
];

function Hero() {
  const { t } = useLang();
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const cradleRef = useRef(null);
  const heightRef = useRef(null);
  const speedRef = useRef(null);
  const heroRef = useRef(null);
  const ctaRef = useRef(null);
  const [status, setStatus] = useState('loading');
  useMagnet(ctaRef);

  // الدخول: الاسم يرتفع من خلف حافة، ثم تظهر الصورة من طاولة المعمل
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let alive = true;
    const context = gsap.context(() => gsap.set('h1, .hero-copy > p, .hero-actions, .hero-portrait', { autoAlpha: 0 }), heroRef);
    const fonts = Promise.race([document.fonts.ready, new Promise((done) => { setTimeout(done, 900); })]);
    fonts.then(() => alive && context.add(() => {
      const split = SplitText.create('h1', { type: 'words', mask: 'words' });
      gsap.timeline({ defaults: { ease: 'power4.out' }, onComplete: () => split.revert() })
        .set('h1', { autoAlpha: 1 })
        .from(split.words, { yPercent: 115, duration: 1.1, stagger: 0.09 })
        .fromTo('.hero-portrait', { autoAlpha: 0, yPercent: 9 }, { autoAlpha: 1, yPercent: 0, duration: 1.3 }, 0.15)
        .to('.hero-copy > p', { autoAlpha: 1, duration: 0.7, ease: 'power1.out' }, 0.5)
        .fromTo('.hero-actions', { autoAlpha: 0, scale: 0.96 }, { autoAlpha: 1, scale: 1, duration: 0.7 }, 0.65);
    }));
    return () => {
      alive = false;
      context.revert();
    };
  }, []);

  // عمق بسيط مع المؤشر: الصورة والخلفية تتحركان عكس بعضهما
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return undefined;
    const hero = heroRef.current;
    const layers = [['.hero-portrait', 16], ['.hero-video', -22]].map(([selector, depth]) => {
      const node = hero.querySelector(selector);
      return { node, depth, x: gsap.quickTo(node, 'x', { duration: 1, ease: 'power3' }) };
    });
    gsap.set(layers[1].node, { scale: 1.05 });
    const move = (event) => {
      const offset = event.clientX / window.innerWidth - 0.5;
      layers.forEach(({ x, depth }) => x(offset * 2 * depth));
    };
    hero.addEventListener('pointermove', move);
    return () => {
      hero.removeEventListener('pointermove', move);
      layers.forEach(({ node }) => gsap.killTweensOf(node));
    };
  }, []);

  // الفيديو يعمل فقط وهو ظاهر، ويتوقف لمن يفضّل تقليل الحركة
  useEffect(() => {
    const video = videoRef.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    video.muted = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    import('./cradleScene')
      .then(({ createCradle, speedFromHeight }) => {
        if (cancelled) return;
        cradleRef.current = createCradle(canvasRef.current, {
          reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
          onReadout: (h) => {
            if (!heightRef.current) return;
            heightRef.current.textContent = (h * 100).toFixed(1);
            speedRef.current.textContent = speedFromHeight(h).toFixed(2);
          },
        });
        setStatus('ready');
      })
      .catch(() => !cancelled && setStatus('unavailable'));
    return () => {
      cancelled = true;
      cradleRef.current?.dispose();
      cradleRef.current = null;
    };
  }, []);

  return (
    <header ref={heroRef} className={`hero is-${status}`} id="top">
      <video ref={videoRef} className="hero-video" src="/videos/hero-brand.mp4" poster="/images/posters/hero.webp" loop muted playsInline preload="auto" aria-hidden="true" tabIndex={-1} />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <h1>{t('علاء صابر معلم فيزياء', 'Alaa Saber Physics Teacher')}</h1>
          <p>
            {t('أدرّس الفيزياء للمرحلة الثانوية في الدمام، وأبدأ من التجربة قبل القانون. بكالوريوس علوم وتربية من جامعة الأزهر، ورخصة مهنية سعودية معتمدة.', 'I teach secondary school physics in Dammam, and I start with the experiment before the law. BSc in Science and Education from Al-Azhar University, with a Saudi professional accreditation.')}
          </p>
          <div className="hero-actions">
            <a ref={ctaRef} className="btn btn-glow" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />{' '}{t('تواصل عبر واتساب', 'Chat on WhatsApp')}
            </a>
            <a className="btn btn-line" href="#videos">{t('شاهد الشروحات', 'Watch the lessons')}</a>
          </div>
        </div>

        <img
          className="hero-portrait"
          src="/images/teacher-portrait.webp"
          width="892"
          height="1210"
          alt={t('الأستاذ علاء صابر', 'Alaa Saber')}
        />
      </div>

      <div className="bench">
        <canvas ref={canvasRef} className="cradle" aria-hidden="true" />
        <div className="wrap bench-front">
          <div className="cradle-controls" role="group" aria-label={t('تجربة بندول نيوتن', 'Newton\'s cradle experiment')}>
            <span>{t('اسحب كرة بيدك، أو أفلت', 'Drag a ball, or release')}</span>
            {launches.map(({ count, label }) => (
              <button
                key={count}
                type="button"
                disabled={status !== 'ready'}
                onClick={() => cradleRef.current?.launch(count)}
              >
                {t(label)}
              </button>
            ))}
          </div>
          <dl className="cradle-readout">
            <div><dt>{t('الارتفاع', 'Height')}</dt><dd><b ref={heightRef}>0.0</b> {t('سم', 'cm')}</dd></div>
            <div><dt>{t('السرعة عند التصادم', 'Impact speed')}</dt><dd><b ref={speedRef}>0.00</b> {t('م/ث', 'm/s')}</dd></div>
            <div className="formula" dir="ltr" aria-label={t('السرعة تساوي جذر ضعف الجاذبية في الارتفاع', 'Speed equals the square root of two g h')}>
              <i>v</i> =
              <svg viewBox="0 0 74 34" width="74" height="34" aria-hidden="true">
                <path d="M2 20l4-3 7 14L21 3h52" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
                <text x="25" y="27" fill="currentColor" fontSize="25">2<tspan fontStyle="italic">gh</tspan></text>
              </svg>
            </div>
          </dl>
        </div>
      </div>
    </header>
  );
}

export default Hero;
