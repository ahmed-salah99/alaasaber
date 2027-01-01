import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n';

const VMAX = 30;
const planets = [
  { id: 'earth', name: ['الأرض', 'Earth'], g: 9.81, color: '#14bac6' },
  { id: 'moon', name: ['القمر', 'Moon'], g: 1.62, color: '#e6ecff' },
  { id: 'mars', name: ['المريخ', 'Mars'], g: 3.72, color: '#f3bd7a' },
  { id: 'jupiter', name: ['المشتري', 'Jupiter'], g: 24.79, color: '#9fe6eb' },
];
const ACCENT = '#ec9f42';

const flight = (angle, speed, g) => {
  const a = (angle * Math.PI) / 180;
  return {
    vx: speed * Math.cos(a),
    vy: speed * Math.sin(a),
    time: (2 * speed * Math.sin(a)) / g,
    range: (speed * speed * Math.sin(2 * a)) / g,
    height: (speed * Math.sin(a)) ** 2 / (2 * g),
  };
};
const farthest = (g) => (VMAX * VMAX) / g;
const newTarget = (g) => farthest(g) * (0.35 + Math.random() * 0.55);

function LabSection() {
  const { t } = useLang();
  const [angle, setAngle] = useState(45);
  const [speed, setSpeed] = useState(20);
  const [planet, setPlanet] = useState(planets[0]);
  const [target, setTarget] = useState(() => farthest(9.81) * 0.7);
  const [message, setMessage] = useState(t('اضبط الزاوية والسرعة لتصيب الهدف.', 'Set the angle and speed to hit the target.'));
  const [hits, setHits] = useState(0);
  const canvasRef = useRef(null);
  const scene = useRef({ shots: [], sparks: [], raf: 0 });
  const settings = useRef(null);
  settings.current = { angle, speed, planet, target };

  const result = flight(angle, speed, planet.g);

  const draw = useRef(() => {});
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const state = scene.current;

    draw.current = (now = performance.now()) => {
      const { clientWidth: w, clientHeight: h } = canvas;
      if (!w) return;
      const ratio = Math.min(window.devicePixelRatio, 2);
      if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
        canvas.width = Math.round(w * ratio);
        canvas.height = Math.round(h * ratio);
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const s = settings.current;
      const world = farthest(s.planet.g) * 1.1;
      const left = 34;
      const ground = h - 44;
      const scale = Math.min((w - left - 16) / world, (ground - 16) / (farthest(s.planet.g) / 2));
      const X = (m) => left + m * scale;
      const Y = (m) => ground - m * scale;

      // الأرض والتدريج
      ctx.strokeStyle = 'rgba(255,255,255,.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, ground);
      ctx.lineTo(w, ground);
      ctx.stroke();
      ctx.fillStyle = '#cdd5f3';
      ctx.font = "500 12px Tajawal, sans-serif";
      ctx.textAlign = 'center';
      const rough = world / (w < 520 ? 4 : 8);
      const base = 10 ** Math.floor(Math.log10(rough));
      const step = [1, 2, 5, 10].map((k) => k * base).find((k) => k >= rough);
      for (let m = 0; X(m) < w - 14; m += step) {
        ctx.fillRect(X(m) - 1, ground, 2, 7);
        ctx.fillText(m, X(m), ground + 24);
      }

      // الهدف
      ctx.save();
      ctx.shadowColor = ACCENT;
      ctx.shadowBlur = 18;
      ctx.strokeStyle = ACCENT;
      ctx.lineWidth = 4;
      [20, 10].forEach((r) => {
        ctx.beginPath();
        ctx.ellipse(X(s.target), ground, r, r * 0.36, 0, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.restore();

      // المسار المتوقع: بدايته فقط، حتى يبقى التصويب تحديًا
      const aim = flight(s.angle, s.speed, s.planet.g);
      ctx.fillStyle = 'rgba(255,255,255,.75)';
      for (let i = 1; i < 9; i += 1) {
        const t = (aim.time * i) / 26;
        ctx.beginPath();
        ctx.arc(X(aim.vx * t), Y(aim.vy * t - (s.planet.g * t * t) / 2), 2.2, 0, 7);
        ctx.fill();
      }

      // المدفع
      ctx.save();
      ctx.translate(X(0), ground - 4);
      ctx.rotate((-s.angle * Math.PI) / 180);
      ctx.fillStyle = '#14bac6';
      ctx.beginPath();
      ctx.roundRect(-8, -9, 46, 18, 7);
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(X(0), ground - 4, 8, 0, 7);
      ctx.fill();

      // المقذوفات وآثارها
      let busy = false;
      state.shots.forEach((shot, index) => {
        const t = Math.min(((now - shot.start) / shot.duration) * shot.time, shot.time);
        const age = state.shots.length - 1 - index;
        ctx.save();
        ctx.globalAlpha = Math.max(0.2, 1 - age * 0.25);
        ctx.strokeStyle = s.planet.color;
        ctx.lineWidth = 3;
        ctx.shadowColor = s.planet.color;
        ctx.shadowBlur = age ? 0 : 14;
        ctx.beginPath();
        for (let i = 0; i <= 60; i += 1) {
          const p = (t * i) / 60;
          ctx.lineTo(X(shot.vx * p), Y(shot.vy * p - (shot.g * p * p) / 2));
        }
        ctx.stroke();
        if (!age) {
          ctx.shadowColor = ACCENT;
          ctx.shadowBlur = 24;
          ctx.fillStyle = ACCENT;
          ctx.beginPath();
          ctx.arc(X(shot.vx * t), Y(shot.vy * t - (shot.g * t * t) / 2) - 3, 9, 0, 7);
          ctx.fill();
        }
        ctx.restore();
        if (t < shot.time) busy = true;
        else if (!shot.landed) {
          shot.landed = true;
          shot.onLand();
          if (shot.hit) {
            state.sparks = Array.from({ length: 46 }, () => ({
              m: shot.range, at: now, a: -Math.random() * Math.PI, v: 60 + Math.random() * 230,
              c: [ACCENT, '#14bac6', '#fff'][Math.floor(Math.random() * 3)],
            }));
          }
        }
      });
      state.sparks = state.sparks.filter((p) => now - p.at < 1100);
      state.sparks.forEach((p) => {
        const t = (now - p.at) / 1000;
        ctx.globalAlpha = 1 - t / 1.1;
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(X(p.m) + Math.cos(p.a) * p.v * t, ground + Math.sin(p.a) * p.v * t + 190 * t * t, 3.4, 0, 7);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      state.raf = busy || state.sparks.length ? requestAnimationFrame(draw.current) : 0;
    };

    const observer = new ResizeObserver(() => { if (!state.raf) draw.current(); });
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(state.raf);
      state.raf = 0;
    };
  }, []);

  useEffect(() => {
    if (!scene.current.raf) draw.current();
  }, [angle, speed, planet, target]);

  const fire = () => {
    const state = scene.current;
    if (state.shots.some((shot) => !shot.landed)) return;
    const hit = Math.abs(result.range - target) <= farthest(planet.g) * 0.028;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    state.shots = [...state.shots.slice(-3), {
      ...result,
      g: planet.g,
      hit: hit && !still,
      start: performance.now(),
      duration: still ? 1 : 700 + Math.sqrt(result.height / farthest(planet.g)) * 1300,
      onLand: () => {
        if (hit) {
          setHits((n) => n + 1);
          setMessage(t(`أصبت الهدف عند ${result.range.toFixed(1)} م. الهدف تحرّك، جرّب من جديد.`, `Hit at ${result.range.toFixed(1)} m. The target moved, try again.`));
          setTarget(newTarget(planet.g));
        } else {
          const gap = Math.abs(result.range - target).toFixed(1);
          setMessage(result.range < target
            ? t(`قصرت عن الهدف بمقدار ${gap} م.`, `Short of the target by ${gap} m.`)
            : t(`تجاوزت الهدف بمقدار ${gap} م.`, `Past the target by ${gap} m.`));
        }
      },
    }];
    setMessage(t('المقذوف في الهواء…', 'Projectile in the air…'));
    if (!state.raf) state.raf = requestAnimationFrame(draw.current);
  };

  const travel = (next) => {
    scene.current.shots = [];
    setPlanet(next);
    setTarget(newTarget(next.g));
    setMessage(t(`الجاذبية على ${next.name[0]} ${next.g} م/ث². لاحظ كيف تغيّر المدى.`, `Gravity on ${next.name[1]} is ${next.g} m/s². See how the range changes.`));
  };

  return (
    <section className="lab" id="lab">
      <div className="wrap">
        <div className="section-head">
          <div>
            <h2 data-rise>{t('جرّب بنفسك: أصب الهدف', 'Try it yourself: hit the target')}</h2>
            <p>{t('درس المقذوفات في لعبة. غيّر الزاوية والسرعة والكوكب، ثم أطلق.', 'A projectile lesson as a game. Change the angle, speed and planet, then fire.')}</p>
          </div>
          <div className="filters" role="group" aria-label={t('اختر الكوكب', 'Choose a planet')}>
            {planets.map((item) => (
              <button key={item.id} type="button" aria-pressed={item === planet} onClick={() => travel(item)}>
                {t(item.name)}
              </button>
            ))}
          </div>
        </div>

        <div className="lab-box">
          <canvas ref={canvasRef} role="img" aria-label={t(`مسار مقذوف، والهدف على بعد ${target.toFixed(1)} متر`, `Projectile path, with the target ${target.toFixed(1)} metres away`)} />
          <div className="lab-panel">
            <label>
              <span>{t('الزاوية', 'Angle')} <b>{angle}°</b></span>
              <input type="range" min="10" max="85" value={angle} onChange={(e) => setAngle(Number(e.target.value))} />
            </label>
            <label>
              <span>{t('السرعة', 'Speed')} <b>{speed} {t('م/ث', 'm/s')}</b></span>
              <input type="range" min="8" max={VMAX} step="0.5" value={speed} onChange={(e) => setSpeed(Number(e.target.value))} />
            </label>
            <button type="button" className="btn btn-glow" onClick={fire}>{t('أطلق', 'Fire')}</button>
          </div>
          <dl className="lab-facts">
            <div><dt>{t('بُعد الهدف', 'Target distance')}</dt><dd>{target.toFixed(1)} {t('م', 'm')}</dd></div>
            <div><dt>{t('أقصى ارتفاع', 'Peak height')}</dt><dd>{result.height.toFixed(1)} {t('م', 'm')}</dd></div>
            <div><dt>{t('زمن الطيران', 'Flight time')}</dt><dd>{result.time.toFixed(2)} {t('ث', 's')}</dd></div>
            <div><dt>{t('إصابات', 'Hits')}</dt><dd>{hits}</dd></div>
            <div className="formula" dir="ltr" aria-label={t('المدى يساوي مربع السرعة في جيب ضعف الزاوية على الجاذبية', 'Range equals speed squared times sine of twice the angle, over g')}>
              <i>R</i> = <i>v</i>² sin 2<i>θ</i> / <i>g</i>
            </div>
          </dl>
          <p className="lab-message" role="status">{message}</p>
        </div>
      </div>
    </section>
  );
}

export default LabSection;
