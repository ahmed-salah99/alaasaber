import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';

const testimonials = [
  {
    name: 'أم علي',
    role: 'أم لطلاب الصف الثاني الثانوي',
    text: 'ممتاز جدًا في شرح الفيزياء بطريقة بسيطة ومفهومة، خاصة في الحركة والجاذبية. الطالب بدأ يفهم ويحب المادة بعد الحصص.',
    rating: 5,
  },
  {
    name: 'عبد الرحمن',
    role: 'طالب الصف الثالث الثانوي',
    text: 'شرح الأستاذ علاء واضح جدًا، ويمتلك أسلوب تفاعلي يجعل الطالب يتذكر المعلومات بسهولة. أنصح به بشدة.',
    rating: 5,
  },
  {
    name: 'أبو ياسر',
    role: 'ولي أمر',
    text: 'أفضل ما يميّز الأستاذ هو ربط النظرية بالتجربة العملية، وهذا ساعد ابني كثيرًا في الفهم والاستعداد للاختبارات.',
    rating: 5,
  },
  {
    name: 'أم سارة',
    role: 'أم لطفلة الصف المتوسط',
    text: 'الحصص منظمة وهادئة، والشرح يربط المفاهيم بواقع الطالب. لاحظت تحسنًا كبيرًا في ثقة ابنتي بنفسها في حل الأسئلة.',
    rating: 5,
  },
  {
    name: 'أبو فهد',
    role: 'ولي أمر',
    text: 'الأسلوب محترف جدًا، والتواصل مع الطالب مستمر، وساعد في رفع مستوى ابني في مادة الفيزياء بشكل واضح ومباشر.',
    rating: 5,
  },
];

function TestimonialsSection() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="kicker">آراء الطلاب وأولياء الأمور</span>
          <h2>ماذا يقول عن دروسه الطلاب وأسرهم؟</h2>
          <p>تجارب تعليمية عملية أثبتت أن أسلوب الشرح المبسط والتفاعل داخل الحصة يحقق فرقًا حقيقيًا.</p>
        </div>

        <div className="testimonials-slider reveal">
          <button
            className="testimonial-nav testimonial-prev"
            aria-label="السابق"
            type="button"
          >
            ‹
          </button>

          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            navigation={{
              prevEl: '.testimonial-prev',
              nextEl: '.testimonial-next',
            }}
            loop={true}
            pagination={{ clickable: true }}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            speed={900}
            direction="horizontal"
            slidesPerView={1}
            spaceBetween={24}
            breakpoints={{
              640: { slidesPerView: 1 },
              900: { slidesPerView: 2 },
              1200: { slidesPerView: 3 },
            }}
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.name}>
                <article className="testimonial-card">
                  <div className="stars" aria-label={`تقييم ${item.rating} من 5`}>
                    {Array.from({ length: item.rating }).map((_, index) => (
                      <span key={`${item.name}-${index}`}>★</span>
                    ))}
                  </div>

                  <p className="testimonial-text">“{item.text}”</p>

                  <div className="testimonial-person">
                    <div className="avatar">{item.name.slice(0, 1)}</div>
                    <div>
                      <strong>{item.name}</strong>
                      <span>{item.role}</span>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            className="testimonial-nav testimonial-next"
            aria-label="التالي"
            type="button"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
