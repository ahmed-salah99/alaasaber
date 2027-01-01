import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useLang } from '../i18n';

const CYCLE = 60; // ثانية حتى تنتظم الكرات من جديد
const SWINGS = 30; // اهتزازات أطول بندول خلال الدورة، وكل بندول بعده يزيد واحدة
const ANGLE = 0.5;

// موجة البندول: طول كل خيط محسوب من T = 2π√(L/g)
function PendulumWave() {
  const { t, lang } = useLang();
  const canvasRef = useRef(null);
  const restartRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let time = 3.4; // نبدأ والموجة ظاهرة
    const draw = () => {
      const count = width < 600 ? 9 : 15;
      const gap = width / count;
      const radius = Math.min(gap * 0.3, 17);
      const longest = height * 0.8;
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < count; i += 1) {
        const rate = SWINGS + i;
        const length = longest * (SWINGS / rate) ** 2;
        const angle = ANGLE * Math.cos((2 * Math.PI * rate * time) / CYCLE);
        const depth = (length * Math.sin(angle)) / longest; // نحو المشاهد أو بعيدًا عنه
        const column = lang === 'ar' ? count - 1 - i : i;
        const x = gap * (column + 0.5);
        const y = length * Math.cos(angle) + depth * longest * 0.42;
        const r = radius * (1 + depth * 0.45);
        ctx.strokeStyle = 'rgba(205, 213, 243, .55)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.fillStyle = i % 3 === 1 ? '#ec9f42' : '#14bac6';
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 255, 255, .5)';
        ctx.beginPath();
        ctx.arc(x - r * 0.32, y - r * 0.34, r * 0.22, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const measure = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    };
    const sizes = new ResizeObserver(measure);
    sizes.observe(canvas);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return () => sizes.disconnect();
    }
    const tick = (now, delta) => {
      time += Math.min(delta, 50) / 1000;
      draw();
    };
    restartRef.current = () => { time = 0; };
    const seen = new IntersectionObserver(([entry]) => {
      gsap.ticker.remove(tick);
      if (entry.isIntersecting) gsap.ticker.add(tick);
    });
    seen.observe(canvas);
    return () => {
      sizes.disconnect();
      seen.disconnect();
      gsap.ticker.remove(tick);
    };
  }, [lang]);

  return (
    <div className="pendulums">
      <canvas ref={canvasRef} role="img" aria-label={t('بندولات بأطوال مختلفة ترسم موجة متحركة', 'Pendulums of different lengths drawing a moving wave')} />
      <div className="wrap">
        <p>{t('موجة البندول: كل خيط أقصر من جاره فيهتز أسرع، وتنتظم الكرات معًا من جديد كل دقيقة.', 'Pendulum wave: each string is shorter than the last, so it swings faster, and the balls line up again every minute.')}</p>
        <button type="button" onClick={() => restartRef.current?.()}>{t('أفلتها من جديد', 'Release them again')}</button>
      </div>
    </div>
  );
}

export default PendulumWave;
