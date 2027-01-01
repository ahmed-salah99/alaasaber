import { motion, useReducedMotion } from 'framer-motion';
import { useLang } from '../i18n';
import { AtomIcon, BoardIcon, CircuitIcon, GraphIcon, QuizIcon, SparkIcon, WheelIcon } from './Icons';

const tools = [
  [AtomIcon, 'محاكي التجارب الفيزيائية', 'Physics experiment simulator'],
  [BoardIcon, 'السبورة الفيزيائية التفاعلية', 'Interactive physics whiteboard'],
  [QuizIcon, 'المسابقات والأسئلة المباشرة', 'Live quizzes and questions'],
  [GraphIcon, 'راسم الرسوم البيانية', 'Graph plotter'],
  [CircuitIcon, 'معمل الدوائر الكهربائية الافتراضي', 'Virtual electric circuits lab'],
  [WheelIcon, 'عجلة اختيار الطلاب العشوائية', 'Random student picker wheel'],
  [SparkIcon, 'استخدام أدوات AI', 'Using AI tools'],
];

function SkillsSection() {
  const { t } = useLang();
  const still = useReducedMotion();
  return (
    <section className="skills" id="skills">
      <div className="wrap">
        <h2 data-rise>{t('أدوات يستخدمها داخل الفصل', 'Tools he uses in class')}</h2>
        <ul className="skill-board">
          {tools.map(([Icon, ar, en], i) => (
            <li key={ar}>
              {/* الأيقونة وحدها تكبر في مكانها، والكلام ثابت */}
              <motion.i
                initial={still ? false : { scale: 0.5 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ type: 'spring', duration: 0.5, bounce: 0.35, delay: (i % 3) * 0.05 }}
              >
                <Icon />
              </motion.i>
              <span>{t(ar, en)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default SkillsSection;
