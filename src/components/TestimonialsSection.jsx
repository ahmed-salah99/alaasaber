import { useState } from 'react';
import { A11y, Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import { LeftIcon, RightIcon, StarIcon } from './Icons';
import { useLang } from '../i18n';

const testimonials = [
  {
    name: ['أم علي', 'Umm Ali'],
    role: ['أم لطلاب الصف الثاني الثانوي', 'Mother of second-year secondary students'],
    text: ['ممتاز جدًا في شرح الفيزياء بطريقة بسيطة ومفهومة، خاصة في الحركة والجاذبية. الطالب بدأ يفهم ويحب المادة بعد الحصص.', 'Excellent at explaining physics in a simple, clear way, especially motion and gravity. The student began to understand and love the subject after the lessons.'],
  },
  {
    name: ['عبد الرحمن', 'Abdulrahman'],
    role: ['طالب الصف الثالث الثانوي', 'Third-year secondary student'],
    text: ['شرح الأستاذ علاء واضح جدًا، ويمتلك أسلوب تفاعلي يجعل الطالب يتذكر المعلومات بسهولة. أنصح به بشدة.', 'Mr Alaa explains very clearly, with an interactive style that makes things easy to remember. I highly recommend him.'],
  },
  {
    name: ['أبو ياسر', 'Abu Yasser'],
    role: ['ولي أمر', 'Parent'],
    text: ['أفضل ما يميّز الأستاذ هو ربط النظرية بالتجربة العملية، وهذا ساعد ابني كثيرًا في الفهم والاستعداد للاختبارات.', 'What sets him apart is linking theory to practical experiments. It helped my son a lot with understanding and preparing for exams.'],
  },
  {
    name: ['أم سارة', 'Umm Sarah'],
    role: ['أم لطفلة الصف المتوسط', 'Mother of a middle school student'],
    text: ['الحصص منظمة وهادئة، والشرح يربط المفاهيم بواقع الطالب. لاحظت تحسنًا كبيرًا في ثقة ابنتي بنفسها في حل الأسئلة.', 'The lessons are calm and organised, and he links ideas to the student\'s real life. I noticed a big improvement in my daughter\'s confidence when solving questions.'],
  },
  {
    name: ['أبو فهد', 'Abu Fahd'],
    role: ['ولي أمر', 'Parent'],
    text: ['الأسلوب محترف جدًا، والتواصل مع الطالب مستمر، وساعد في رفع مستوى ابني في مادة الفيزياء بشكل واضح ومباشر.', 'Very professional, always in touch with the student, and he clearly raised my son\'s level in physics.'],
  },
];

// نكرر البطاقات مرة ليعمل الدوران اللانهائي على الشاشات العريضة
const slides = [...testimonials, ...testimonials];

function TestimonialsSection() {
  const { t } = useLang();
  const [swiper, setSwiper] = useState(null);
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <section className="testimonials" id="testimonials">
      <div className="wrap section-head">
        <h2 data-rise>{t('ماذا يقول الطلاب وأولياء الأمور', 'What students and parents say')}</h2>
        <div className="slider-nav">
          <button type="button" onClick={() => swiper?.slidePrev()} aria-label={t('الرأي السابق', 'Previous review')}><RightIcon /></button>
          <button type="button" onClick={() => swiper?.slideNext()} aria-label={t('الرأي التالي', 'Next review')}><LeftIcon /></button>
        </div>
      </div>
      <Swiper
        className="quotes"
        modules={[A11y, Autoplay, EffectCoverflow, Pagination]}
        effect="coverflow"
        coverflowEffect={{ rotate: 28, stretch: 0, depth: 170, modifier: 1, slideShadows: false }}
        loop
        centeredSlides
        slidesPerView="auto"
        slideToClickedSlide
        grabCursor
        speed={450}
        autoplay={still ? false : { delay: 1300, disableOnInteraction: false, pauseOnMouseEnter: true }}
        onSwiper={setSwiper}
      >
        {slides.map(({ name, role, text }, i) => (
          <SwiperSlide key={i}>
            <figure className="quote">
              <span className="quote-stars" role="img" aria-label={t('5 من 5 نجوم', '5 out of 5 stars')}>
                {[1, 2, 3, 4, 5].map((n) => <StarIcon key={n} />)}
              </span>
              <blockquote>{t(text)}</blockquote>
              <figcaption>
                <span aria-hidden="true">{t(name).split(' ').at(-1).replace(/^ال/, '').slice(0, 1)}</span>
                <div><strong>{t(name)}</strong>{t(role)}</div>
              </figcaption>
            </figure>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default TestimonialsSection;
