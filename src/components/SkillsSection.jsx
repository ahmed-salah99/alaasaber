import GravityBox from './GravityBox';
import { useLang } from '../i18n';

const skills = [
  ['التدريس بالإنجليزية', 'Teaching in English'],
  ['الحاسب الآلي وICDL', 'Computing and ICDL'],
  ['الذكاء الاصطناعي', 'Artificial intelligence'],
  ['عروض PowerPoint تفاعلية', 'Interactive PowerPoint lessons'],
  ['التوجيه الصحي المدرسي', 'School health guidance'],
  ['الخطابة وتحفيظ القرآن', 'Public speaking and Quran teaching'],
  ['التسويق الإلكتروني', 'Digital marketing'],
];

function SkillsSection() {
  const { t } = useLang();
  return (
    <section className="skills" id="skills">
      <div className="wrap skills-grid">
        <div>
          <h2 data-rise>{t('أدوات يستخدمها داخل الفصل وخارجه', 'Tools he uses in and out of class')}</h2>
          <dl className="languages">
            <div><dt>{t('العربية', 'Arabic')}</dt><dd>{t('لغة أم', 'Native')}</dd></div>
            <div><dt>{t('الإنجليزية', 'English')}</dt><dd>{t('جيد', 'Good')}</dd></div>
          </dl>
        </div>
        <GravityBox items={skills} />
      </div>
    </section>
  );
}

export default SkillsSection;
