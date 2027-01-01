import OrbitPhoto from './OrbitPhoto';
import { useLang } from '../i18n';

const pillars = [
  {
    title: ['خلفية أزهرية عميقة', 'Deep Al-Azhar background'],
    text: ['دراسة بالمعاهد والجامعات الأزهرية، وشهادة عالية القراءات من معهد القراءات الأزهري.', 'Studied at Al-Azhar institutes and university, with an advanced certificate in Quranic recitations.'],
  },
  {
    title: ['خبرة في مصر والسعودية', 'Experience in Egypt and Saudi Arabia'],
    text: ['تدريس في البلدين، وفي مدارس أهلية بالرياض والدمام، مع رخصة مهنية سعودية معتمدة.', 'Taught in both countries, including private schools in Riyadh and Dammam, with a Saudi professional accreditation.'],
  },
  {
    title: ['تطوير مستمر للأدوات', 'Always learning new tools'],
    text: ['دورات في الحاسب الآلي والتسويق الإلكتروني والذكاء الاصطناعي، إلى جانب التخصص العلمي.', 'Courses in computing, digital marketing and artificial intelligence, alongside the science specialism.'],
  },
];

function AboutSection() {
  const { t } = useLang();
  return (
    <section className="about" id="about">
      <div className="wrap about-grid">
        <div className="about-text">
          <h2 data-rise>{t('معلّم شغفه الأول توصيل الفكرة، مش مجرد إنهاء المنهج', 'A teacher who cares about the idea landing, not just finishing the syllabus')}</h2>
          <p>
            {t('علاء صابر عبدالله أحمد، حاصل على بكالوريوس العلوم والتربية، شعبة الطبيعة والكيمياء، من جامعة الأزهر عام 2020. عمل معلمًا لمادة الفيزياء في مصر، ثم انتقل إلى المملكة العربية السعودية في سن الرابعة والعشرين، وعمل في مدارس أهلية بالرياض والدمام، إلى جانب حلقات تحفيظ القرآن الكريم.', 'Alaa Saber Abdullah Ahmed holds a BSc in Science and Education (Physics and Chemistry) from Al-Azhar University, 2020. He taught physics in Egypt, then moved to Saudi Arabia at the age of twenty-four, where he has worked in private schools in Riyadh and Dammam as well as in Quran memorisation circles.')}
          </p>
          <p>
            {t('عمل معلم علوم للمرحلتين الابتدائية والمتوسطة ومعلم فيزياء للمرحلة الثانوية بشركة المدارس المتقدمة من 2023 إلى 2025، ويعمل حاليًا معلم فيزياء للمرحلة الثانوية بمدارس البسام الأهلية بالدمام منذ عام 2026.', 'From 2023 to 2025 he taught science to primary and middle school students and physics to secondary students at the Advanced Schools Company. Since 2026 he has taught secondary physics at Al-Bassam Schools in Dammam.')}
          </p>
          <p>
            {t('منذ صغره اهتم بحفظ القرآن الكريم وبرع في الخطابة، ثم التحق بسلاح المظلات المصري لأداء الخدمة العسكرية قبل أن يتفرّغ للتدريس بالكامل.', 'From an early age he memorised the Quran and excelled at public speaking. He completed his military service in the Egyptian paratroopers before turning to teaching full time.')}
          </p>
        </div>
        <OrbitPhoto />
      </div>
      <dl className="wrap pillars">
        {pillars.map(({ title, text }) => (
          <div key={title[0]}><dt>{t(title)}</dt><dd>{t(text)}</dd></div>
        ))}
      </dl>
    </section>
  );
}

export default AboutSection;
