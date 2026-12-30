import { useState } from 'react';
import { A11y, EffectCards, Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-cards';
import Lightbox from './Lightbox';
import { LeftIcon, RightIcon } from './Icons';

const groups = [
  {
    name: 'الاعتماد والخبرة',
    certs: [
      {
        file: 'license',
        src: '/images/license-public.webp', // نسخة محجوب منها رقم الجواز
        title: 'شهادة الاعتماد المهني، معلم ثانوي',
        issuer: 'وزارة الموارد البشرية والتنمية الاجتماعية',
        text: 'تشهد بمطابقة المؤهلات لمهنة معلم ثانوي في المملكة (رمز المهنة 233001).',
      },
      {
        file: 'khibra',
        title: 'إفادة خبرة مهنية موثّقة',
        issuer: 'شركة المدارس المتقدمة، فرع حي القادسية',
        text: 'تثبت العمل بمهنة معلم من 2023 إلى 2025.',
      },
      {
        file: 'g2',
        title: 'شهادة شكر وتقدير',
        issuer: 'مدارس البسام الأهلية',
        text: 'تقديرًا للعطاء المتميز في العام الدراسي 1448 هـ.',
      },
    ],
  },
  {
    name: 'التدريب والتأهيل',
    certs: [
      {
        file: 'ainshams',
        title: 'تدريس العلوم باللغة الإنجليزية',
        issuer: 'جامعة عين شمس ومؤسسة دار الخبرة للتنمية',
        text: 'تأهيل معلمي العلوم، 50 ساعة تدريبية بتقدير امتياز.',
      },
      {
        file: 'training-report',
        title: 'أنماط تعلّم الطلبة وتصميم خبرات التعلم',
        issuer: 'وحدة ضمان الجودة، مدارس البسام',
        text: 'الاختبار البعدي للبرنامج التدريبي: 100%، 25 إجابة صحيحة من 25، ديسمبر 2026.',
      },
      {
        file: 'fusha',
        title: 'تعليم العربية الفصحى بالفطرة والممارسة',
        issuer: 'مدارس البسام، فرع الشاطئ',
        text: 'تقييم الأداء التطبيقي في الفصحى: مستوى متقدم بنسبة 78.6%، نوفمبر 2026.',
      },
      {
        file: 'icdl',
        title: 'ICDL V6، قيادة الحاسوب',
        issuer: 'مركز Binary Systems المعتمد',
        text: '24 ساعة تدريبية.',
      },
      {
        file: 'health',
        src: '/images/health-public.webp', // نسخة محجوب منها رقم الهوية
        title: 'التوجيه الصحي المدرسي',
        issuer: 'الإدارة العامة للتعليم بمنطقة الرياض',
        text: 'البرنامج التأسيسي للموظفين بالمدارس، 15 ساعة تدريبية.',
      },
    ],
  },
  {
    name: 'العلوم الشرعية',
    certs: [
      {
        file: 'qiraat',
        title: 'شهادة عالية القراءات',
        issuer: 'معهد بنها بنون، الأزهر الشريف',
        text: 'إعداد معلمي القرآن الكريم، بتقدير عام امتياز.',
      },
    ],
  },
];

const certs = groups.flatMap((group) => group.certs).map((cert) => ({
  ...cert,
  src: cert.src ?? `/images/${cert.file}.jpg`,
  thumb: `/images/thumbs/${cert.file}.webp`,
}));

function CertificatesSection() {
  const [deck, setDeck] = useState(null);
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);
  const current = certs[active];

  return (
    <section className="certs" id="certs">
      <div className="wrap">
        <h2 data-rise>مؤهلات موثّقة من جهات رسمية</h2>
        <div className="cert-layout">
          <div className="cert-index">
            {groups.map((group) => (
              <div key={group.name}>
                <h3>{group.name}</h3>
                <ul>
                  {group.certs.map(({ file, title }) => {
                    const index = certs.findIndex((cert) => cert.file === file);
                    return (
                      <li key={file}>
                        <button type="button" aria-pressed={index === active} onClick={() => deck?.slideTo(index)}>
                          {title}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div className="cert-stage">
            <Swiper
              className="cert-deck"
              modules={[A11y, EffectCards, Keyboard]}
              effect="cards"
              grabCursor
              keyboard={{ enabled: true, onlyInViewport: true }}
              cardsEffect={{ perSlideOffset: 9, perSlideRotate: 3, slideShadows: false }}
              onSwiper={setDeck}
              onSlideChange={(swiper) => setActive(swiper.activeIndex)}
            >
              {certs.map((cert, i) => (
                <SwiperSlide key={cert.file}>
                  <button
                    type="button"
                    tabIndex={i === active ? 0 : -1}
                    aria-label={`كبّر ${cert.title}`}
                    onClick={() => (i === active ? setOpenIndex(i) : deck?.slideTo(i))}
                  >
                    <img src={cert.thumb} alt="" draggable="false" />
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="cert-caption">
              <button type="button" disabled={active === 0} onClick={() => deck?.slidePrev()} aria-label="الشهادة السابقة"><RightIcon /></button>
              <div aria-live="polite" key={current.file}>
                <strong>{current.issuer}</strong>
                <p>{current.text}</p>
              </div>
              <button type="button" disabled={active === certs.length - 1} onClick={() => deck?.slideNext()} aria-label="الشهادة التالية"><LeftIcon /></button>
            </div>
          </div>
        </div>
      </div>
      <Lightbox items={certs} index={openIndex} onChange={setOpenIndex} />
    </section>
  );
}

export default CertificatesSection;
