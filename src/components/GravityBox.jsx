import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useLang } from '../i18n';

const planets = [
  { id: 'moon', g: 1.62, label: ['القمر', 'Moon'] },
  { id: 'earth', g: 9.81, label: ['الأرض', 'Earth'] },
  { id: 'jupiter', g: 24.79, label: ['المشتري', 'Jupiter'] },
];
const STEP = 1000 / 60;

// المهارات أجسام حقيقية: تسقط وتتصادم وتُرمى باليد (فكرة Falling Text من React Bits، بمحرك matter-js)
function GravityBox({ items }) {
  const { t } = useLang();
  const boxRef = useRef(null);
  const worldRef = useRef(null);
  const [planet, setPlanet] = useState('earth');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let cleanup = () => {};
    let cancelled = false;

    const start = async () => {
      const [{ default: Matter }] = await Promise.all([import('matter-js'), document.fonts.ready]);
      if (cancelled) return;
      const { Engine, Bodies, Body, Composite, Constraint, Sleeping } = Matter;
      const pills = [...box.querySelectorAll('li')];
      const engine = Engine.create({ enableSleeping: true, positionIterations: 12 });
      engine.gravity.y = 1;
      let width = box.clientWidth;
      let height = box.clientHeight;
      let walls = [];

      const sizes = pills.map((pill) => [pill.offsetWidth, pill.offsetHeight]);
      const bodies = sizes.map(([w, h]) => Bodies.rectangle(0, 0, w, h, { chamfer: { radius: h / 2 - 1 }, restitution: 0.45, friction: 0.3, frictionAir: 0.008, density: 0.001 }));
      const wake = () => bodies.forEach((body) => Sleeping.set(body, false));
      const build = () => {
        Composite.remove(engine.world, walls);
        const fixed = { isStatic: true, friction: 0.6 };
        walls = [
          Bodies.rectangle(width / 2, height + 42, width + 400, 100, fixed),
          Bodies.rectangle(-42, height / 2 - 1000, 100, height + 3000, fixed),
          Bodies.rectangle(width + 42, height / 2 - 1000, 100, height + 3000, fixed),
        ];
        Composite.add(engine.world, walls);
      };
      const drop = () => {
        bodies.forEach((body, i) => {
          const half = sizes[i][0] / 2 + 8;
          Body.setPosition(body, { x: gsap.utils.clamp(half, Math.max(half, width - half), width * (0.2 + 0.6 * ((i * 0.37) % 1))), y: -50 - i * 62 });
          Body.setAngle(body, (i % 2 ? 1 : -1) * (0.15 + i * 0.05));
          Body.setVelocity(body, { x: 0, y: 0 });
          Body.setAngularVelocity(body, 0);
        });
        wake();
      };
      // نفس القفزة على كل كوكب: على القمر ترتفع عاليًا وتهبط ببطء، وعلى المشتري بالكاد ترتفع
      const jump = () => {
        wake();
        bodies.forEach((body, i) => {
          Body.setVelocity(body, { x: (i % 2 ? 1 : -1) * 1.2, y: -7 - (i % 3) });
          Body.setAngularVelocity(body, (i % 2 ? 1 : -1) * 0.03);
        });
      };
      const paint = () => pills.forEach((pill, i) => {
        const { position, angle } = bodies[i];
        pill.style.transform = `translate(${position.x - sizes[i][0] / 2}px, ${position.y - sizes[i][1] / 2}px) rotate(${angle}rad)`;
      });

      build();
      drop();
      Composite.add(engine.world, bodies);
      setReady(true);
      paint();

      // السحب والرمي باليد
      let grip = null;
      let pointer = null;
      let from = null;
      const at = (event) => {
        const area = box.getBoundingClientRect();
        return { x: event.clientX - area.left, y: event.clientY - area.top };
      };
      const down = (event) => {
        const i = pills.indexOf(event.target.closest('li'));
        if (i < 0 || event.button) return;
        event.preventDefault();
        pointer = event.pointerId;
        box.setPointerCapture(pointer);
        const point = at(event);
        from = { ...point, held: i };
        const offset = Matter.Vector.sub(point, bodies[i].position);
        grip = Constraint.create({ pointA: point, bodyB: bodies[i], pointB: offset, stiffness: 0.12, damping: 0.1, length: 0 });
        Composite.add(engine.world, grip);
        pills[i].classList.add('is-held');
        wake();
      };
      const move = (event) => {
        if (!grip || event.pointerId !== pointer) return;
        const point = at(event);
        grip.pointA = { x: gsap.utils.clamp(0, width, point.x), y: gsap.utils.clamp(0, height, point.y) };
        Sleeping.set(grip.bodyB, false);
      };
      const up = (event) => {
        if (!grip) return;
        const end = at(event);
        const tapped = event.type === 'pointerup' && Math.hypot(end.x - from.x, end.y - from.y) < 8;
        Composite.remove(engine.world, grip);
        grip = null;
        if (tapped) Body.setVelocity(bodies[from.held], { x: (from.held % 2 ? 1 : -1) * 2, y: -11 }); // لمسة واحدة تقفز بها المهارة
        pills.forEach((pill) => pill.classList.remove('is-held'));
      };
      box.addEventListener('pointerdown', down);
      box.addEventListener('pointermove', move);
      box.addEventListener('pointerup', up);
      box.addEventListener('pointercancel', up);

      let visible = true;
      let rest = 0;
      const tick = (time, delta) => {
        if (!visible) return;
        rest = Math.min(rest + delta, STEP * 3);
        while (rest >= STEP) {
          Engine.update(engine, STEP);
          rest -= STEP;
        }
        paint();
      };
      gsap.ticker.add(tick);
      const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
      seen.observe(box);
      const resized = new ResizeObserver(() => {
        if (box.clientWidth === width && box.clientHeight === height) return;
        width = box.clientWidth;
        height = box.clientHeight;
        build();
        drop();
      });
      resized.observe(box);

      worldRef.current = { engine, jump };
      cleanup = () => {
        gsap.ticker.remove(tick);
        seen.disconnect();
        resized.disconnect();
        box.removeEventListener('pointerdown', down);
        box.removeEventListener('pointermove', move);
        box.removeEventListener('pointerup', up);
        box.removeEventListener('pointercancel', up);
        Composite.clear(engine.world, false);
        Engine.clear(engine);
        worldRef.current = null;
      };
    };

    // المحرك لا يُحمَّل إلا عند الوصول للقسم، ولو تعذّر تبقى القائمة كما هي
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      start().catch(() => {});
    }, { threshold: 0.35 });
    near.observe(box);
    return () => {
      cancelled = true;
      near.disconnect();
      cleanup();
    };
  }, []);

  const choose = ({ id, g }) => {
    setPlanet(id);
    const world = worldRef.current;
    if (!world) return;
    world.engine.gravity.y = g / 9.81;
    world.jump();
  };

  return (
    <div className={`gravity ${ready ? 'is-ready' : ''}`}>
      <ul ref={boxRef}>
        {items.map((item) => <li key={item[0]}>{t(item)}</li>)}
      </ul>
      <div className="gravity-bar">
        <p>{t('اختر الجاذبية، أو المس مهارة وحرّكها بيدك', 'Pick a gravity, or tap and move a skill yourself')}</p>
        <div role="group" aria-label={t('الجاذبية', 'Gravity')}>
          {planets.map((item) => (
            <button key={item.id} type="button" aria-pressed={planet === item.id} onClick={() => choose(item)}>
              {t(item.label)} <small>{item.g} {t('م/ث²', 'm/s²')}</small>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default GravityBox;
