import AutoAwesomeOutlined from '@mui/icons-material/AutoAwesomeOutlined';
import CampaignOutlined from '@mui/icons-material/CampaignOutlined';
import ComputerOutlined from '@mui/icons-material/ComputerOutlined';
import HealthAndSafetyOutlined from '@mui/icons-material/HealthAndSafetyOutlined';
import LanguageOutlined from '@mui/icons-material/LanguageOutlined';
import MenuBookOutlined from '@mui/icons-material/MenuBookOutlined';
import RecordVoiceOverOutlined from '@mui/icons-material/RecordVoiceOverOutlined';
import SlideshowOutlined from '@mui/icons-material/SlideshowOutlined';
import SmartToyOutlined from '@mui/icons-material/SmartToyOutlined';

const languageItems = [
  { name: 'العربية', value: '100%', label: 'لغة أم' },
  { name: 'الإنجليزية', value: '72%', label: 'جيد' },
];

const skillTags = [
  { label: 'تدريس بالإنجليزية', icon: RecordVoiceOverOutlined },
  { label: 'الحاسب الآلي وICDL', icon: ComputerOutlined },
  { label: 'التسويق الإلكتروني', icon: CampaignOutlined },
  { label: 'الذكاء الاصطناعي', icon: SmartToyOutlined },
  { label: 'التوجيه الصحي المدرسي', icon: HealthAndSafetyOutlined },
  { label: 'الخطابة وتحفيظ القرآن', icon: MenuBookOutlined },
  { label: 'عرض تقديمي تفاعلي (PowerPoint)', icon: SlideshowOutlined },
];

function SkillsSection() {
  return (
    <section className="skills" id="skills">
      <div className="wrap skill-cols reveal-stagger">
        <div>
          <span className="kicker">اللغات</span>
          <h2 className="skill-heading"><LanguageOutlined aria-hidden="true" />التواصل بلغتين</h2>

          {languageItems.map((item) => (
            <div className="lang-item" key={item.name}>
              <div className="lang-top">
                <span>{item.name}</span>
                <span>{item.label}</span>
              </div>
              <div className="lang-bar">
                <div className="lang-fill" style={{ width: item.value }}></div>
              </div>
            </div>
          ))}
        </div>

        <div>
          <span className="kicker">مهارات ودورات إضافية</span>
          <h2 className="skill-heading"><AutoAwesomeOutlined aria-hidden="true" />أدوات يستخدمها داخل الفصل وخارجه</h2>
          <div className="tags">
            {skillTags.map(({ label, icon: Icon }) => (
              <span className="tag" key={label}>
                <Icon fontSize="small" aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
