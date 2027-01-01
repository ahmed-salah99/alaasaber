import { useRef, useState } from 'react';
import { A11y, EffectCards, Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-cards';
import Lightbox from './Lightbox';
import { LeftIcon, RightIcon } from './Icons';
import { useLang } from '../i18n';
import { useTilt } from '../pointerMotion';

const groups = [
  {
    name: ['الاعتماد والخبرة', 'Accreditation and experience'],
    certs: [
      {
        file: 'license',
        src: '/images/license-public.webp', // نسخة محجوب منها رقم الجواز
        title: ['شهادة الاعتماد المهني، معلم ثانوي', 'Professional accreditation, secondary teacher'],
        issuer: ['وزارة الموارد البشرية والتنمية الاجتماعية', 'Ministry of Human Resources and Social Development'],
        text: ['تشهد بمطابقة المؤهلات لمهنة معلم ثانوي في المملكة (رمز المهنة 233001).', 'Certifies that his qualifications match the occupation of secondary teacher in Saudi Arabia (occupation code 233001).'],
      },
      {
        file: 'khibra',
        title: ['إفادة خبرة مهنية موثّقة', 'Certified letter of experience'],
        issuer: ['شركة المدارس المتقدمة، فرع حي القادسية', 'Advanced Schools Company, Al-Qadisiyah branch'],
        text: ['تثبت العمل بمهنة معلم من 2023 إلى 2025.', 'Confirms his work as a teacher from 2023 to 2025.'],
      },
      {
        file: 'g2',
        title: ['شهادة شكر وتقدير', 'Certificate of appreciation'],
        issuer: ['مدارس البسام الأهلية', 'Al-Bassam Schools'],
        text: ['تقديرًا للعطاء المتميز في العام الدراسي 1448 هـ.', 'In recognition of outstanding work in the 1448 AH school year.'],
      },
    ],
  },
  {
    name: ['التدريب والتأهيل', 'Training'],
    certs: [
      {
        file: 'ainshams',
        title: ['تدريس العلوم باللغة الإنجليزية', 'Teaching science in English'],
        issuer: ['جامعة عين شمس ومؤسسة دار الخبرة للتنمية', 'Ain Shams University and Dar Al-Khibra Foundation for Development'],
        text: ['تأهيل معلمي العلوم، 50 ساعة تدريبية بتقدير امتياز.', 'Science teacher training, 50 hours, graded Excellent.'],
      },
      {
        file: 'training-report',
        title: ['أنماط تعلّم الطلبة وتصميم خبرات التعلم', 'Student learning styles and learning design'],
        issuer: ['وحدة ضمان الجودة، مدارس البسام', 'Quality Assurance Unit, Al-Bassam Schools'],
        text: ['الاختبار البعدي للبرنامج التدريبي: 100%، 25 إجابة صحيحة من 25، ديسمبر 2026.', 'Training programme post-test: 100%, 25 correct answers out of 25, December 2026.'],
      },
      {
        file: 'fusha',
        title: ['تعليم العربية الفصحى بالفطرة والممارسة', 'Teaching Standard Arabic through immersion and practice'],
        issuer: ['مدارس البسام، فرع الشاطئ', 'Al-Bassam Schools, Al-Shati branch'],
        text: ['تقييم الأداء التطبيقي في الفصحى: مستوى متقدم بنسبة 78.6%، نوفمبر 2026.', 'Applied performance assessment in Standard Arabic: advanced level, 78.6%, November 2026.'],
      },
      {
        file: 'icdl',
        title: ['ICDL V6، قيادة الحاسوب', 'ICDL V6, computer skills'],
        issuer: ['مركز Binary Systems المعتمد', 'Binary Systems, accredited centre'],
        text: ['24 ساعة تدريبية.', '24 training hours.'],
      },
      {
        file: 'health',
        src: '/images/health-public.webp', // نسخة محجوب منها رقم الهوية
        title: ['التوجيه الصحي المدرسي', 'School health guidance'],
        issuer: ['الإدارة العامة للتعليم بمنطقة الرياض', 'General Directorate of Education, Riyadh Region'],
        text: ['البرنامج التأسيسي للموظفين بالمدارس، 15 ساعة تدريبية.', 'Foundation programme for school staff, 15 training hours.'],
      },
    ],
  },
  {
    name: ['العلوم الشرعية', 'Quranic studies'],
    certs: [
      {
        file: 'qiraat',
        title: ['شهادة عالية القراءات', 'Advanced certificate in Quranic recitations'],
        issuer: ['معهد بنها بنون، الأزهر الشريف', 'Benha Institute for Boys, Al-Azhar'],
        text: ['إعداد معلمي القرآن الكريم، بتقدير عام امتياز.', 'Preparation of Quran teachers, overall grade Excellent.'],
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
  const { t } = useLang();
  const [deck, setDeck] = useState(null);
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);
  const current = certs[active];
  const stageRef = useRef(null);
  useTilt(stageRef, '.swiper-slide-active > button');

  return (
    <section className="certs" id="certs">
      <div className="wrap">
        <h2 data-rise>{t('مؤهلات موثّقة من جهات رسمية', 'Qualifications certified by official bodies')}</h2>
        <div className="cert-layout">
          <div className="cert-index">
            {groups.map((group) => (
              <div key={group.name[0]}>
                <h3>{t(group.name)}</h3>
                <ul>
                  {group.certs.map(({ file, title }) => {
                    const index = certs.findIndex((cert) => cert.file === file);
                    return (
                      <li key={file}>
                        <button type="button" aria-pressed={index === active} onClick={() => deck?.slideTo(index)}>
                          {t(title)}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div className="cert-stage" ref={stageRef}>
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
                    aria-label={`${t('كبّر', 'Enlarge')} ${t(cert.title)}`}
                    onClick={() => (i === active ? setOpenIndex(i) : deck?.slideTo(i))}
                  >
                    <img src={cert.thumb} alt="" draggable="false" />
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="cert-caption">
              <button type="button" disabled={active === 0} onClick={() => deck?.slidePrev()} aria-label={t('الشهادة السابقة', 'Previous certificate')}><RightIcon /></button>
              <div aria-live="polite" key={current.file}>
                <strong>{t(current.issuer)}</strong>
                <p>{t(current.text)}</p>
              </div>
              <button type="button" disabled={active === certs.length - 1} onClick={() => deck?.slideNext()} aria-label={t('الشهادة التالية', 'Next certificate')}><LeftIcon /></button>
            </div>
          </div>
        </div>
      </div>
      <Lightbox items={certs} index={openIndex} onChange={setOpenIndex} />
    </section>
  );
}

export default CertificatesSection;
