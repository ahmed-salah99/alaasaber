import { useState } from 'react';

const certs = [
  {
    tag: 'السيرة الذاتية',
    title: 'السيرة الذاتية للأستاذ علاء',
    text: 'السيرة الذاتية والخبرات والمؤهلات المهنية.',
    image: '/images/cvimage.png',
    alt: 'السيرة الذاتية للأستاذ علاء',
    featured: true,
  },
  {
    tag: 'تأهيل تدريسي',
    title: 'تأهيل معلمي العلوم للتدريس باللغة الإنجليزية',
    text: 'جامعة عين شمس، بالتعاون مع مؤسسة دار الخبرة للتنمية — بتقدير امتياز، 50 ساعة تدريبية.',
    image: '/images/ainshams.jpg',
    alt: 'شهادة جامعة عين شمس',
  },
  {
    tag: 'وزارة التعليم السعودية',
    title: 'البرنامج التأسيسي في التوجيه الصحي للموظفين بالمدارس',
    text: 'الإدارة العامة للتعليم بمنطقة الرياض — إدارة التدريب التربوي والابتعاث، 15 ساعة تدريبية.',
    image: '/images/health.jpg',
    alt: 'شهادة التوجيه الصحي',
  },
  {
    tag: 'مهارات حاسوبية',
    title: 'ICDL V6 — رخصة القيادة الدولية لاستخدام الحاسوب',
    text: 'مركز Binary Systems المعتمد من Harvard Business Center وMicrosoft Partner، 24 ساعة تدريبية.',
    image: '/images/icdl.jpg',
    alt: 'شهادة ICDL',
  },
  {
    tag: 'علوم شرعية',
    title: 'شهادة عالية القراءات',
    text: 'معهد بنها بنون لإعداد معلمي القرآن الكريم، الأزهر الشريف — بتقدير عام امتياز.',
    image: '/images/qiraat.jpg',
    alt: 'شهادة عالية القراءات',
  },
  {
    tag: 'رخصة معتمدة',
    title: 'شهادة الاعتماد المهني — معلم ثانوي',
    text: 'صادرة عن وزارة الموارد البشرية والتنمية الاجتماعية بالمملكة العربية السعودية، تشهد بمطابقة المؤهلات لمهنة معلم ثانوي (رمز المهنة 233001).',
    image: '/images/license.jpg',
    alt: 'شهادة الاعتماد المهني - معلم ثانوي',
    eager: true,
    featured: true,
  },
  {
    tag: 'إفادة خبرة',
    title: 'إفادة خبرة مهنية موثّقة',
    text: 'شركة المدارس المتقدمة — فرع حي القادسية، تثبت العمل بمهنة معلم من 2023 إلى 2025.',
    image: '/images/khibra.jpg',
    alt: 'إفادة خبرة',
    featured: true,
  },
  {
    tag: 'شهادة شكر وتقدير',
    title: 'شهادة تقدير من مدارس البسام الأهلية',
    text: 'تقديرًا للجهود المبذولة والعطاء المتميز في أداء الرسالة التعليمية للعام الدراسي 1448 هـ.',
    image: '/images/g2.jpg',
    alt: 'شهادة شكر وتقدير من مدارس البسام الأهلية',
  },
];

function CertificatesSection() {
  const [selectedImage, setSelectedImage] = useState(null);

  const handleTilt = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 18;
    const rotateX = (0.5 - y) * 18;

    event.currentTarget.style.setProperty('--rx', `${rotateX}deg`);
    event.currentTarget.style.setProperty('--ry', `${rotateY}deg`);
  };

  const resetTilt = (event) => {
    event.currentTarget.style.setProperty('--rx', '0deg');
    event.currentTarget.style.setProperty('--ry', '0deg');
  };

  return (
    <section className="certs" id="certs">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="kicker">الشهادات والتراخيص</span>
          <h2>مؤهلات موثّقة من جهات رسمية</h2>
          <p>
            من الرخصة المهنية السعودية إلى شهادات التخصص العلمي والتقني، وصولًا إلى الإجازة
            الأزهرية في القراءات.
          </p>
        </div>

        <div className="cert-grid reveal-stagger">
          {certs.map((cert) => (
            <div
              className={`cert-card tilt-card${cert.eager ? ' cert-license' : ''}${cert.featured ? ' cert-featured' : ''}`}
              key={cert.title}
              onClick={() => setSelectedImage({ src: cert.image, alt: cert.alt, title: cert.title })}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setSelectedImage({ src: cert.image, alt: cert.alt, title: cert.title });
                }
              }}
              onMouseMove={handleTilt}
              onMouseLeave={resetTilt}
              role="button"
              tabIndex={0}
              aria-label={`عرض الصورة: ${cert.title}`}
            >
              <div className="cert-thumb">
                <img
                  src={cert.image}
                  alt={cert.alt}
                  loading={cert.eager ? 'eager' : 'lazy'}
                  fetchPriority={cert.eager ? 'high' : 'auto'}
                />
              </div>
              <div className="cert-body">
                <span className="cert-tag">{cert.tag}</span>
                <h4>{cert.title}</h4>
                <p>{cert.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div className="image-lightbox" onClick={() => setSelectedImage(null)}>
          <div className="image-lightbox-panel" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="image-lightbox-close"
              aria-label="إغلاق الصورة"
              onClick={() => setSelectedImage(null)}
            >
              ×
            </button>
            <img src={selectedImage.src} alt={selectedImage.alt} />
            <div className="image-lightbox-caption">{selectedImage.title}</div>
          </div>
        </div>
      )}
    </section>
  );
}

export default CertificatesSection;
