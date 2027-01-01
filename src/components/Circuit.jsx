import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { useLang } from '../i18n';

gsap.registerPlugin(MotionPathPlugin);

const WIRE = 'M230 210 H400 V40 H30 V210 Z'; // اتجاه الإلكترونات: من السالب إلى الموجب
const ELECTRONS = Array.from({ length: 16 }, (_, i) => i);
const RAYS = Array.from({ length: 8 }, (_, i) => i * 45);
const VOLT = 1.5;
const OHMS = 10;

// دائرة كهربائية تعمل: المفتاح يوصل التيار، وعدد البطاريات يغيّر سرعته وسطوع المصباح
function Circuit() {
  const { t } = useLang();
  const rootRef = useRef(null);
  const flowRef = useRef(null);
  const [closed, setClosed] = useState(false);
  const [cells, setCells] = useState(1);
  const volts = cells * VOLT;

  useEffect(() => {
    const root = rootRef.current;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const context = gsap.context(() => {
      const flow = gsap.timeline({ paused: true });
      gsap.utils.toArray('.electron').forEach((dot, i) => {
        const start = i / ELECTRONS.length;
        flow.fromTo(dot, { motionPath: { path: WIRE, start, end: start } }, { motionPath: { path: WIRE, start, end: start + 1 }, duration: 14, ease: 'none', repeat: -1, immediateRender: true }, 0);
      });
      flow.timeScale(0);
      flowRef.current = still ? null : flow;
    }, root);

    // المفتاح يُغلق وحده أول مرة ليرى الزائر الفكرة، والحركة تتوقف خارج الشاشة
    let shown = false;
    let timer = 0;
    const seen = new IntersectionObserver(([entry]) => {
      flowRef.current?.paused(!entry.isIntersecting);
      if (shown || entry.intersectionRatio < 0.6) return;
      shown = true;
      timer = setTimeout(() => setClosed(true), 500);
    }, { threshold: [0, 0.6] });
    seen.observe(root);
    return () => {
      seen.disconnect();
      clearTimeout(timer);
      flowRef.current = null;
      context.revert();
    };
  }, []);

  useEffect(() => {
    if (flowRef.current) gsap.to(flowRef.current, { timeScale: closed ? cells : 0, duration: closed ? 0.6 : 0.25, overwrite: true });
  }, [closed, cells]);

  return (
    <div className={`circuit ${closed ? 'is-on' : ''}`} ref={rootRef} style={{ '--power': closed ? cells / 3 : 0 }}>
      <svg viewBox="0 0 440 250" aria-hidden="true">
        <path d={WIRE} className="wire" />
        <g>{ELECTRONS.map((i) => <circle key={i} className="electron" r="5" />)}</g>

        <rect x="172" y="22" width="76" height="36" className="gap" />
        <path d="M172 40 H178 M242 40 H248" className="wire" />
        <line x1="180" y1="40" x2="240" y2="40" className="lever" />
        <circle cx="180" cy="40" r="7" className="node" />
        <circle cx="240" cy="40" r="7" className="node" />

        <g transform="translate(400 125)">
          {RAYS.map((angle) => <line key={angle} x1="0" x2="0" y1="-44" y2="-56" transform={`rotate(${angle})`} className="ray" />)}
          <circle r="34" className="bulb" />
          <circle r="34" className="bulb-light" />
          <path d="M0 34 V16 L-11 4 L0 -6 L11 -16 L0 -26 V-34" className="filament" />
        </g>

        {Array.from({ length: cells }, (_, i) => (
          <g key={i} transform={`translate(${215 + (i - (cells - 1) / 2) * 44} 210)`} className="cell">
            <rect x="-8" y="-26" width="16" height="52" className="gap" />
            <line x1="-8" x2="-8" y1="-24" y2="24" />
            <line x1="8" x2="8" y1="-13" y2="13" className="minus" />
          </g>
        ))}
      </svg>

      <div className="circuit-controls">
        <button type="button" className="switch" role="switch" aria-checked={closed} onClick={() => setClosed((on) => !on)}>
          <span aria-hidden="true" /> {t('المفتاح', 'Switch')}
        </button>
        <div role="group" aria-label={t('عدد البطاريات', 'Number of batteries')}>
          {[1, 2, 3].map((n) => (
            <button key={n} type="button" aria-pressed={cells === n} onClick={() => setCells(n)}>
              {t(['بطارية', 'بطاريتان', '3 بطاريات'][n - 1], n === 1 ? '1 battery' : `${n} batteries`)}
            </button>
          ))}
        </div>
      </div>
      <p className="circuit-reading" role="status">
        {closed
          ? t(`التيار ${(volts / OHMS).toFixed(2)} أمبير = ${volts.toFixed(1)} فولت ÷ ${OHMS} أوم`, `Current ${(volts / OHMS).toFixed(2)} A = ${volts.toFixed(1)} V ÷ ${OHMS} Ω`)
          : t('الدائرة مفتوحة: لا يمر تيار. أغلق المفتاح.', 'The circuit is open, so no current flows. Close the switch.')}
      </p>
    </div>
  );
}

export default Circuit;
