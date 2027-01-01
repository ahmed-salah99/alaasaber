import { useEffect, useRef } from 'react';
import { useReducedMotion, useScroll } from 'framer-motion';
import { useLang } from '../i18n';

const timelineItems = [
  {
    year: ['2020', '2020'],
    title: ['بكالوريوس العلوم والتربية، جامعة الأزهر', 'BSc in Science and Education, Al-Azhar University'],
    text: ['تخرّج من شعبة الطبيعة والكيمياء، بعد مسار دراسي أزهري شمل حفظ القرآن الكريم والخطابة.', 'Graduated in Physics and Chemistry, after an Al-Azhar education that included memorising the Quran and public speaking.'],
  },
  {
    year: ['قبل 2023', 'Before 2023'],
    title: ['معلم فيزياء في مصر، وخدمة عسكرية بسلاح المظلات', 'Physics teacher in Egypt, and military service in the paratroopers'],
    text: ['عمل لسنوات معلمًا لمادة الفيزياء في مصر، وأدى الخدمة العسكرية قبل السفر للعمل بالخارج.', 'Taught physics in Egypt for years and completed his military service before moving to work abroad.'],
  },
  {
    year: ['2023 إلى 2025', '2023 to 2025'],
    title: ['معلم علوم وفيزياء، شركة المدارس المتقدمة بالسعودية', 'Science and physics teacher, Advanced Schools Company, Saudi Arabia'],
    text: ['علوم للمرحلتين الابتدائية والمتوسطة وفيزياء للثانوية، مع مدارس أهلية في الرياض وحلقات تحفيظ القرآن.', 'Science for primary and middle school and physics for secondary, alongside private schools in Riyadh and Quran circles.'],
  },
  {
    year: ['2026 حتى الآن', '2026 to now'],
    title: ['معلم فيزياء ثانوي، مدارس البسام الأهلية بالدمام', 'Secondary physics teacher, Al-Bassam Schools, Dammam'],
    text: ['تدريس الفيزياء بالاعتماد على التجارب العملية والنماذج التفاعلية داخل الفصل والمعمل.', 'Teaching physics through practical experiments and interactive models, in the classroom and the lab.'],
  },
];

// منحنى الموضع مع الزمن، والزمن من اليمين إلى اليسار
const CURVE = 'M1200 318 C1080 312 1010 292 900 262 S680 205 600 172 S390 92 300 70 S90 32 0 24';
const marks = [1050, 750, 450, 150];

function TimelineSection() {
  const { t } = useLang();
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
        <h2 data-rise>{t('من مقاعد الدراسة إلى فصول الفيزياء', 'From student desk to physics classroom')}</h2>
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
          <span className="axis-y">{t('الخبرة', 'Experience')}</span>
          <span className="axis-x">{t('الزمن', 'Time')}</span>
        </div>
        <ol className="stations" ref={listRef}>
          {timelineItems.map(({ year, title, text }) => (
            <li key={year[0]}>
              <time>{t(year)}</time>
              <h3>{t(title)}</h3>
              <p>{t(text)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default TimelineSection;
