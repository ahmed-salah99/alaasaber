import AutoAwesomeOutlined from '@mui/icons-material/AutoAwesomeOutlined';
import MilitaryTechOutlined from '@mui/icons-material/MilitaryTechOutlined';
import PublicOutlined from '@mui/icons-material/PublicOutlined';
import SchoolOutlined from '@mui/icons-material/SchoolOutlined';

function AboutSection() {
  const pillars = [
    {
      icon: SchoolOutlined,
      color: 'var(--blue)',
      title: 'خلفية أزهرية عميقة',
      text: 'دراسة بالمعاهد والجامعات الأزهرية، وشهادة عالية القراءات من معهد القراءات الأزهري.',
    },
    {
      icon: PublicOutlined,
      color: 'var(--teal)',
      title: 'خبرة ميدانية في مملكتين تعليميتين',
      text: 'تدريس في مصر والسعودية، بمدارس أهلية في الرياض والدمام، مع رخصة مهنية سعودية معتمدة.',
    },
    {
      icon: MilitaryTechOutlined,
      color: 'var(--amber)',
      title: 'انضباط واتزان من الخدمة العسكرية',
      text: 'خريج سلاح المظلات المصري، ينقل الانضباط والجدّية إلى داخل الفصل.',
    },
    {
      icon: AutoAwesomeOutlined,
      color: '#8B5CF6',
      title: 'تطوير مستمر للأدوات',
      text: 'دورات في الحاسب الآلي، والتسويق الإلكتروني، والذكاء الاصطناعي، إلى جانب التخصص العلمي.',
    },
  ];

  return (
    <section className="about" id="about">
      <div className="wrap about-grid reveal-stagger">
        <div className="timeline-electrons about-electrons" aria-hidden="true">
          <span className="timeline-orbit timeline-orbit-a" />
          <span className="timeline-orbit timeline-orbit-b" />
          <span className="timeline-orbit timeline-orbit-c" />
          <span className="timeline-nucleus" />
        </div>
        <div>
          <span className="kicker">نبذة</span>
          <h2 style={{ fontSize: 'clamp(24px,3vw,32px)', margin: '0 0 20px' }}>
            معلّم شغفه الأول توصيل الفكرة، مش مجرد إنهاء المنهج
          </h2>
          <p>
            حاصل على بكالوريوس العلوم والتربية – شعبة الطبيعة والكيمياء من جامعة الأزهر عام 2020.
            عمل معلمًا لمادة الفيزياء في مصر، ثم انتقل إلى المملكة العربية السعودية في سن الرابعة
            والعشرين، وعمل في مدارس أهلية بالرياض والدمام، إلى جانب حلقات تحفيظ القرآن الكريم.
          </p>
          <p>
            عمل معلم علوم للمرحلتين الابتدائية والمتوسطة ومعلم فيزياء للمرحلة الثانوية بشركة المدارس
            المتقدمة خلال الفترة من 2023 إلى 2025، ويعمل حاليًا معلم فيزياء للمرحلة الثانوية بمدارس
            البسام الأهلية بالدمام منذ عام 2026.
          </p>
          <p>
            منذ صغره اهتم بحفظ القرآن الكريم وبرع في الخطابة، ودرس في المعاهد والجامعات الأزهرية، ثم
            التحق بسلاح المظلات المصري لأداء الخدمة العسكرية قبل أن يتفرّغ للتدريس بالكامل.
          </p>
        </div>

        <div className="pillars reveal-stagger">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div className="pillar" key={pillar.title}>
                <span className="pillar-icon" style={{ '--pillar-color': pillar.color }}>
                  <Icon fontSize="small" aria-hidden="true" />
                </span>
                <div>
                  <h4>{pillar.title}</h4>
                  <p>{pillar.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
