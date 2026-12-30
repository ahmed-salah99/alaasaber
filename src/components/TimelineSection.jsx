import { useEffect, useRef } from 'react';
import { useReducedMotion, useScroll } from 'framer-motion';

const timelineItems = [
  {
    year: '2020',
    title: 'بكالوريوس العلوم والتربية، جامعة الأزهر',
    text: 'تخرّج من شعبة الطبيعة والكيمياء، بعد مسار دراسي أزهري شمل حفظ القرآن الكريم والخطابة.',
  },
  {
    year: 'قبل 2023',
    title: 'معلم فيزياء في مصر، وخدمة عسكرية بسلاح المظلات',
    text: 'عمل لسنوات معلمًا لمادة الفيزياء في مصر، وأدى الخدمة العسكرية قبل السفر للعمل بالخارج.',
  },
  {
    year: '2023 إلى 2025',
    title: 'معلم علوم وفيزياء، شركة المدارس المتقدمة بالسعودية',
    text: 'علوم للمرحلتين الابتدائية والمتوسطة وفيزياء للثانوية، مع مدارس أهلية في الرياض وحلقات تحفيظ القرآن.',
  },
  {
    year: '2026 حتى الآن',
    title: 'معلم فيزياء ثانوي، مدارس البسام الأهلية بالدمام',
    text: 'تدريس الفيزياء بالاعتماد على التجارب العملية والنماذج التفاعلية داخل الفصل والمعمل.',
  },
];

// منحنى الموضع مع الزمن، والزمن من اليمين إلى اليسار
const CURVE = 'M1200 318 C1080 312 1010 292 900 262 S680 205 600 172 S390 92 300 70 S90 32 0 24';
const marks = [1050, 750, 450, 150];

function TimelineSection() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const drawnRef = useRef(null);
  const ballRef = useRef(null);
  const listRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start 0.75', 'end 0.85'] });

  useEffect(() => {
    const path = pathRef.current;
    const total = path.getTotalLength();
    const svg = path.ownerSVGElement;

    // نقاط تقاطع المنحنى مع كل محطة
    const points = marks.map((x) => {
      let low = 0;
      let high = total;
      for (let i = 0; i < 24; i += 1) {
        const mid = (low + high) / 2;
        if (path.getPointAtLength(mid).x > x) low = mid; else high = mid;
      }
      return { at: low, y: path.getPointAtLength(low).y };
    });
    svg.querySelectorAll('[data-mark]').forEach((mark, i) => {
      mark.querySelector('circle').setAttribute('cy', points[i].y);
      mark.querySelector('line').setAttribute('y1', points[i].y);
    });

    const draw = (progress) => {
      const length = Math.max(0, Math.min(1, progress)) * points[3].at;
      const point = path.getPointAtLength(length);
      ballRef.current.setAttribute('transform', `translate(${point.x} ${point.y - 15})`);
      drawnRef.current.style.strokeDasharray = `${length} ${total}`;
      listRef.current.style.setProperty('--fall', progress);
      [...listRef.current.children].forEach((item, i) => {
        item.classList.toggle('is-reached', length >= points[i].at - 2);
      });
    };
    if (reduceMotion) {
      draw(1);
      return undefined;
    }
    draw(scrollYProgress.get());
    return scrollYProgress.on('change', draw);
  }, [reduceMotion, scrollYProgress]);

  return (
    <section className="timeline" id="timeline" ref={sectionRef}>
      <div className="wrap">
        <h2 data-rise>من مقاعد الدراسة إلى فصول الفيزياء</h2>
        <div className="plot">
          <svg viewBox="0 0 1200 350" aria-hidden="true">
            <path d="M1199 0 V348 H0" className="plot-axis" />
            <path ref={pathRef} d={CURVE} className="plot-guide" />
            <path ref={drawnRef} d={CURVE} className="plot-line" />
            {marks.map((x) => (
              <g data-mark key={x}>
                <line x1={x} x2={x} y1="200" y2="348" />
                <circle cx={x} cy="200" r="6" />
              </g>
            ))}
            <g ref={ballRef}><circle r="15" className="plot-ball" /></g>
          </svg>
          <span className="axis-y">الخبرة</span>
          <span className="axis-x">الزمن</span>
        </div>
        <ol className="stations" ref={listRef}>
          {timelineItems.map(({ year, title, text }) => (
            <li key={year}>
              <time>{year}</time>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default TimelineSection;
