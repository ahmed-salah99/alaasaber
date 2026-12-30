import { useState } from 'react';
import Lightbox from './Lightbox';

const photos = [
  { id: 1, title: 'كلمة افتتاح أسبوع الفيزياء العالمي' },
  { id: 2, title: 'الأجهزة العملية على طاولة العرض' },
  { id: 3, title: 'المعلمون والطلاب حول التجربة' },
  { id: 4, title: 'مع الزملاء في مدارس البسام' },
].map((photo) => ({
  ...photo,
  src: `/images/physics-week-${photo.id}.jpg`,
  thumb: `/images/thumbs/physics-week-${photo.id}.webp`,
}));

function PhysicsWeekSection() {
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="week" id="physics-week">
      <div className="wrap week-grid">
        <div>
          <h2 data-rise>أسبوع الفيزياء العالمي: كل دائرة كهربائية تحكي قصة</h2>
          <p>
            من 8 إلى 14 نوفمبر خرجت الفيزياء من المعمل إلى ساحة المدرسة: دوائر كهربائية وأجهزة
            عملية على طاولة واحدة، والأستاذ علاء يقدّمها للمعلمين والطلاب.
          </p>
        </div>
        <div className="week-panels">
          {photos.map((photo, i) => (
            <button
              key={photo.id}
              type="button"
              className={i === active ? 'is-active' : ''}
              aria-label={`كبّر صورة: ${photo.title}`}
              onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(i)}
              onFocus={(event) => event.currentTarget.matches(':focus-visible') && setActive(i)}
              onClick={() => (i === active ? setOpenIndex(i) : setActive(i))}
            >
              <img src={photo.thumb} alt="" loading="lazy" />
              <span>{photo.title}</span>
            </button>
          ))}
        </div>
      </div>
      <Lightbox items={photos} index={openIndex} onChange={setOpenIndex} />
    </section>
  );
}

export default PhysicsWeekSection;
