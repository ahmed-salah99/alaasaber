import ClassOutlined from '@mui/icons-material/ClassOutlined';
import MilitaryTechOutlined from '@mui/icons-material/MilitaryTechOutlined';
import SchoolOutlined from '@mui/icons-material/SchoolOutlined';
import ScienceOutlined from '@mui/icons-material/ScienceOutlined';

const timelineItems = [
  {
    icon: SchoolOutlined,
    year: '2020',
    title: 'بكالوريوس العلوم والتربية — جامعة الأزهر',
    text: 'تخرّج من شعبة الطبيعة والكيمياء، بعد مسار دراسي أزهري شمل المعاهد والجامعات، وحفظ القرآن الكريم والخطابة.',
  },
  {
    icon: MilitaryTechOutlined,
    year: 'قبل 2023',
    title: 'معلم فيزياء في مصر + خدمة عسكرية بسلاح المظلات',
    text: 'التحق بسلاح المظلات المصري لأداء الخدمة العسكرية، وعمل لسنوات معلمًا لمادة الفيزياء في مصر قبل السفر للعمل بالخارج.',
  },
  {
    icon: ClassOutlined,
    year: '2023 — 2025',
    title: 'معلم علوم وفيزياء — شركة المدارس المتقدمة، المملكة العربية السعودية',
    text: 'معلم علوم للمرحلتين الابتدائية والمتوسطة، ومعلم فيزياء للمرحلة الثانوية، إلى جانب العمل بمدارس أهلية في الرياض وحلقات تحفيظ القرآن الكريم.',
  },
  {
    icon: ScienceOutlined,
    year: '2026 — حتى الآن',
    title: 'معلم فيزياء ثانوي — مدارس البسام الأهلية، الدمام',
    text: 'تدريس مادة الفيزياء للمرحلة الثانوية، بالاعتماد على التجارب العملية والنماذج التفاعلية داخل الفصل والمعمل.',
  },
];

function TimelineSection() {
  return (
    <section className="timeline-wrap" id="timeline">
      <div className="wrap">
        <div className="timeline-electrons" aria-hidden="true">
          <span className="timeline-orbit timeline-orbit-a" />
          <span className="timeline-orbit timeline-orbit-b" />
          <span className="timeline-orbit timeline-orbit-c" />
          <span className="timeline-nucleus" />
        </div>
        <div className="timeline-electrons timeline-electrons-secondary" aria-hidden="true">
          <span className="timeline-orbit timeline-orbit-a" />
          <span className="timeline-orbit timeline-orbit-b" />
          <span className="timeline-orbit timeline-orbit-c" />
          <span className="timeline-nucleus" />
        </div>
        <div className="section-head reveal">
          <span className="kicker">المسيرة المهنية</span>
          <h2>من مقاعد الدراسة إلى فصول الفيزياء</h2>
          <p>
            رحلة تدريسية امتدت بين مصر والمملكة العربية السعودية، جمعت بين التأهيل الأكاديمي
            والخبرة الميدانية المباشرة.
          </p>
        </div>

        <div className="tl reveal-stagger">
          {timelineItems.map((item) => {
            const Icon = item.icon;
            return (
              <div className="tl-item" key={item.year}>
                <span className="tl-icon" aria-hidden="true"><Icon fontSize="small" /></span>
                <div className="yr">{item.year}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default TimelineSection;
