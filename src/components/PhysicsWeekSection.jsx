import { useState } from 'react';
import Circuit from './Circuit';
import Lightbox from './Lightbox';
import { useLang } from '../i18n';

const photos = [
  { id: 1, title: ['كلمة افتتاح أسبوع الفيزياء العالمي', 'Opening speech of World Physics Week'] },
  { id: 2, title: ['الأجهزة العملية على طاولة العرض', 'Lab equipment on the display table'] },
  { id: 3, title: ['المعلمون والطلاب حول التجربة', 'Teachers and students around the experiment'] },
  { id: 4, title: ['مع الزملاء في مدارس البسام', 'With colleagues at Al-Bassam Schools'] },
].map((photo) => ({
  ...photo,
  src: `/images/physics-week-${photo.id}.jpg`,
  thumb: `/images/thumbs/physics-week-${photo.id}.webp`,
}));

function PhysicsWeekSection() {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="week" id="physics-week">
      <div className="wrap week-grid">
        <div>
          <h2 data-rise>{t('أسبوع الفيزياء العالمي: كل دائرة كهربائية تحكي قصة', 'World Physics Week: every circuit tells a story')}</h2>
          <p>
            {t('من 8 إلى 14 نوفمبر خرجت الفيزياء من المعمل إلى ساحة المدرسة: دوائر كهربائية وأجهزة عملية على طاولة واحدة، والأستاذ علاء يقدّمها للمعلمين والطلاب.', 'From 8 to 14 November, physics left the lab for the school hall: circuits and working equipment on one table, presented by Alaa to teachers and students.')}
          </p>
          <Circuit />
        </div>
        <div className="week-panels">
          {photos.map((photo, i) => (
            <button
              key={photo.id}
              type="button"
              className={i === active ? 'is-active' : ''}
              aria-label={`${t('كبّر صورة', 'Enlarge photo')}: ${t(photo.title)}`}
              onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(i)}
              onFocus={(event) => event.currentTarget.matches(':focus-visible') && setActive(i)}
              onClick={() => (i === active ? setOpenIndex(i) : setActive(i))}
            >
              <img src={photo.thumb} alt="" loading="lazy" />
              <span>{t(photo.title)}</span>
            </button>
          ))}
        </div>
      </div>
      <Lightbox items={photos} index={openIndex} onChange={setOpenIndex} />
    </section>
  );
}

export default PhysicsWeekSection;
