const skills = [
  'التدريس بالإنجليزية',
  'الحاسب الآلي وICDL',
  'الذكاء الاصطناعي',
  'عروض PowerPoint تفاعلية',
  'التوجيه الصحي المدرسي',
  'الخطابة وتحفيظ القرآن',
  'التسويق الإلكتروني',
];

function SkillsSection() {
  return (
    <section className="skills" id="skills">
      <div className="wrap skills-grid">
        <div>
          <h2 data-rise>أدوات يستخدمها داخل الفصل وخارجه</h2>
          <dl className="languages">
            <div><dt>العربية</dt><dd>لغة أم</dd></div>
            <div><dt>الإنجليزية</dt><dd>جيد</dd></div>
          </dl>
        </div>
        <ul className="skill-list">
          {skills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
      </div>
    </section>
  );
}

export default SkillsSection;
