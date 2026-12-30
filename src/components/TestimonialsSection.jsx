import { useState } from 'react';
import { A11y, Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import { LeftIcon, RightIcon, StarIcon } from './Icons';

const testimonials = [
  {
    name: 'أم علي',
    role: 'أم لطلاب الصف الثاني الثانوي',
    text: 'ممتاز جدًا في شرح الفيزياء بطريقة بسيطة ومفهومة، خاصة في الحركة والجاذبية. الطالب بدأ يفهم ويحب المادة بعد الحصص.',
  },
  {
    name: 'عبد الرحمن',
    role: 'طالب الصف الثالث الثانوي',
    text: 'شرح الأستاذ علاء واضح جدًا، ويمتلك أسلوب تفاعلي يجعل الطالب يتذكر المعلومات بسهولة. أنصح به بشدة.',
  },
  {
    name: 'أبو ياسر',
    role: 'ولي أمر',
    text: 'أفضل ما يميّز الأستاذ هو ربط النظرية بالتجربة العملية، وهذا ساعد ابني كثيرًا في الفهم والاستعداد للاختبارات.',
  },
  {
    name: 'أم سارة',
    role: 'أم لطفلة الصف المتوسط',
    text: 'الحصص منظمة وهادئة، والشرح يربط المفاهيم بواقع الطالب. لاحظت تحسنًا كبيرًا في ثقة ابنتي بنفسها في حل الأسئلة.',
  },
  {
    name: 'أبو فهد',
    role: 'ولي أمر',
    text: 'الأسلوب محترف جدًا، والتواصل مع الطالب مستمر، وساعد في رفع مستوى ابني في مادة الفيزياء بشكل واضح ومباشر.',
  },
];

// نكرر البطاقات مرة ليعمل الدوران اللانهائي على الشاشات العريضة
const slides = [...testimonials, ...testimonials];

function TestimonialsSection() {
  const [swiper, setSwiper] = useState(null);
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <section className="testimonials" id="testimonials">
      <div className="wrap section-head">
        <h2 data-rise>ماذا يقول الطلاب وأولياء الأمور</h2>
        <div className="slider-nav">
          <button type="button" onClick={() => swiper?.slidePrev()} aria-label="الرأي السابق"><RightIcon /></button>
          <button type="button" onClick={() => swiper?.slideNext()} aria-label="الرأي التالي"><LeftIcon /></button>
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
        speed={750}
        autoplay={still ? false : { delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
        onSwiper={setSwiper}
      >
        {slides.map(({ name, role, text }, i) => (
          <SwiperSlide key={`${name}-${i}`}>
            <figure className="quote">
              <span className="quote-stars" role="img" aria-label="5 من 5 نجوم">
                {[1, 2, 3, 4, 5].map((n) => <StarIcon key={n} />)}
              </span>
              <blockquote>{text}</blockquote>
              <figcaption>
                <span aria-hidden="true">{name.split(' ').at(-1).replace(/^ال/, '').slice(0, 1)}</span>
                <div><strong>{name}</strong>{role}</div>
              </figcaption>
            </figure>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default TestimonialsSection;
