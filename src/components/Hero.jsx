import { useEffect, useRef, useState } from 'react';
import { WhatsAppIcon } from './Icons';
import { whatsappUrl } from '../data/site';

const launches = [
  { count: 1, label: 'كرة' },
  { count: 2, label: 'كرتان' },
  { count: 3, label: 'ثلاث كرات' },
];

function Hero() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const cradleRef = useRef(null);
  const heightRef = useRef(null);
  const speedRef = useRef(null);
  const [status, setStatus] = useState('loading');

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
    <header className={`hero is-${status}`} id="top">
      <video ref={videoRef} className="hero-video" src="/videos/hero-brand.mp4" poster="/images/posters/hero.webp" loop muted playsInline preload="auto" aria-hidden="true" tabIndex={-1} />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <h1>علاء صابر معلم فيزياء</h1>
          <p>
            أدرّس الفيزياء للمرحلة الثانوية في الدمام، وأبدأ من التجربة قبل القانون. بكالوريوس علوم
            وتربية من جامعة الأزهر، ورخصة مهنية سعودية معتمدة.
          </p>
          <div className="hero-actions">
            <a className="btn btn-glow" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> تواصل عبر واتساب
            </a>
            <a className="btn btn-line" href="#videos">شاهد الشروحات</a>
          </div>
        </div>

        <img
          className="hero-portrait"
          src="/images/teacher-cutout.webp"
          width="655"
          height="905"
          alt="الأستاذ علاء صابر بمعطف المعمل"
        />
      </div>

      <div className="bench">
        <canvas ref={canvasRef} className="cradle" aria-hidden="true" />
        <div className="wrap bench-front">
          <div className="cradle-controls" role="group" aria-label="تجربة بندول نيوتن">
            <span>اسحب كرة بيدك، أو أفلت</span>
            {launches.map(({ count, label }) => (
              <button
                key={count}
                type="button"
                disabled={status !== 'ready'}
                onClick={() => cradleRef.current?.launch(count)}
              >
                {label}
              </button>
            ))}
          </div>
          <dl className="cradle-readout">
            <div><dt>الارتفاع</dt><dd><b ref={heightRef}>0.0</b> سم</dd></div>
            <div><dt>السرعة عند التصادم</dt><dd><b ref={speedRef}>0.00</b> م/ث</dd></div>
            <div className="formula" dir="ltr" aria-label="السرعة تساوي جذر ضعف الجاذبية في الارتفاع">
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
