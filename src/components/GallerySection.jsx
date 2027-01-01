import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import Lightbox from './Lightbox';
import { PauseIcon, PlayIcon } from './Icons';
import { galleryFilters, galleryItems } from '../data/gallery';
import { useLang } from '../i18n';

const SPEED = 55; // بكسل في الثانية
const MIN_SET = 34; // مجموع نسب العرض الكافي لتغطية أوسع شاشة

// صف لا نهائي: يتحرك وحده، ويسرع مع التمرير، ويُسحب باليد
function MarqueeRow({ items, direction, playing, onOpen }) {
  const { t } = useLang();
  const viewRef = useRef(null);
  const trackRef = useRef(null);
  const playingRef = useRef(playing);
  const [near, setNear] = useState(false);
  playingRef.current = playing;

  const set = useMemo(() => {
    const width = items.reduce((sum, item) => sum + item.ratio, 0);
    const repeat = Math.max(1, Math.ceil(MIN_SET / 2 / width));
    return Array.from({ length: repeat }, () => items).flat();
  }, [items]);

  // نحمّل صور الصف كله قبل الوصول إليه بشاشتين حتى لا يظهر فارغًا
  useEffect(() => {
    const ahead = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      ahead.disconnect();
    }, { rootMargin: '200% 0px' });
    ahead.observe(viewRef.current);
    return () => ahead.disconnect();
  }, []);

  useEffect(() => {
    const view = viewRef.current;
    const track = trackRef.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let setWidth = 0;
    let x = 0;
    let throwSpeed = 0;
    let pace = 1;
    let scrollBoost = 0;
    let lastScroll = window.scrollY;
    let hover = false;
    let visible = false;
    let drag = null;
    const skew = gsap.quickTo(track, 'skewX', { duration: 0.5, ease: 'power3' });

    const measure = () => {
      setWidth = track.scrollWidth / 2;
      if (direction > 0 && x === 0) x = -setWidth / 2;
    };
    const tick = (time, delta) => {
      const scroll = window.scrollY;
      const scrolled = scroll - lastScroll;
      lastScroll = scroll;
      if (!visible || !setWidth) return;
      const dt = Math.min(delta, 50) / 1000;
      scrollBoost += (Math.min(Math.abs(scrolled) * 0.35, 14) - scrollBoost) * 0.12;
      const target = !playingRef.current || drag ? 0 : hover ? 0.15 : 1;
      pace += (target - pace) * 0.08;
      if (!drag) {
        x += direction * SPEED * (pace + scrollBoost * (playingRef.current ? 1 : 0)) * dt + throwSpeed * dt;
        throwSpeed *= 0.94;
      }
      x = gsap.utils.wrap(-setWidth, 0, x);
      gsap.set(track, { x });
      skew(gsap.utils.clamp(-7, 7, direction * -scrollBoost * 0.8 - throwSpeed * 0.003));
    };

    const down = (event) => {
      if (event.button) return;
      drag = { id: event.pointerId, from: event.clientX, last: event.clientX, at: performance.now(), moved: false };
      throwSpeed = 0;
    };
    const move = (event) => {
      if (!drag || event.pointerId !== drag.id) return;
      if (!drag.moved && Math.abs(event.clientX - drag.from) > 6) {
        drag.moved = true;
        view.setPointerCapture(drag.id);
        view.classList.add('is-dragging');
      }
      if (!drag.moved) return;
      const now = performance.now();
      const dx = event.clientX - drag.last;
      x += dx;
      throwSpeed = gsap.utils.clamp(-2600, 2600, (dx / Math.max(now - drag.at, 8)) * 1000);
      drag.last = event.clientX;
      drag.at = now;
    };
    const up = () => {
      if (!drag) return;
      if (performance.now() - drag.at > 90) throwSpeed = 0;
      if (drag.moved) {
        view.dataset.dragged = 'true';
        setTimeout(() => delete view.dataset.dragged, 0);
      }
      view.classList.remove('is-dragging');
      drag = null;
    };
    const enter = (event) => { hover = event.pointerType === 'mouse'; };
    const leave = () => { hover = false; };
    // لوحة المفاتيح: نُدخل الصورة المركّز عليها إلى الشاشة
    const focus = (event) => {
      view.scrollLeft = 0;
      if (!event.target.matches(':focus-visible')) return;
      x = 40 - event.target.offsetLeft;
      hover = true;
    };

    const sizes = new ResizeObserver(measure);
    sizes.observe(track);
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { rootMargin: '120px' });
    seen.observe(view);
    gsap.ticker.add(tick);
    const events = { pointerdown: down, pointermove: move, pointerup: up, pointercancel: up, pointerenter: enter, pointerleave: leave, focusin: focus, focusout: leave };
    Object.entries(events).forEach(([name, fn]) => view.addEventListener(name, fn));
    return () => {
      gsap.ticker.remove(tick);
      gsap.killTweensOf(track);
      sizes.disconnect();
      seen.disconnect();
      Object.entries(events).forEach(([name, fn]) => view.removeEventListener(name, fn));
    };
  }, [direction, set]);

  const renderSet = (copy) =>
    set.map((item, i) => {
      const extra = copy > 0 || i >= items.length;
      return (
        <button
          type="button"
          className="photo"
          key={`${copy}-${i}`}
          style={{ '--ratio': item.ratio }}
          tabIndex={extra ? -1 : undefined}
          aria-hidden={extra || undefined}
          onClick={() => !viewRef.current.dataset.dragged && onOpen(item)}
        >
          <img src={item.thumb} alt="" loading={near ? 'eager' : 'lazy'} draggable="false" />
          <span dir={t('rtl', 'ltr')}>{t(item.title)}</span>
        </button>
      );
    });

  return (
    <div className="marquee" ref={viewRef} dir="ltr">
      <div className="marquee-track" ref={trackRef}>
        {renderSet(0)}
        {renderSet(1)}
      </div>
    </div>
  );
}

function GallerySection() {
  const { t } = useLang();
  const [filter, setFilter] = useState('all');
  const [playing, setPlaying] = useState(true);
  const [openIndex, setOpenIndex] = useState(null);

  const items = useMemo(
    () => (filter === 'all' ? galleryItems : galleryItems.filter((item) => item.group === filter)),
    [filter],
  );
  const rows = useMemo(() => {
    const count = items.length > 20 ? 3 : 2;
    return Array.from({ length: count }, (_, row) => items.filter((_item, i) => i % count === row));
  }, [items]);

  return (
    <section className="gallery" id="gallery">
      <div className="wrap section-head">
        <h2 data-rise>{t('الفيزياء بالتجربة قبل النظرية', 'Physics by experiment before theory')}</h2>
        <div className="filters" role="group" aria-label={t('تصفية الصور', 'Filter photos')}>
          {galleryFilters.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>
              {t(label)}
            </button>
          ))}
          <button
            type="button"
            className="marquee-toggle"
            aria-label={playing ? t('أوقف حركة الصور', 'Pause the photos') : t('شغّل حركة الصور', 'Play the photos')}
            onClick={() => setPlaying((value) => !value)}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>
        </div>
      </div>

      <div className="photo-rows" key={filter}>
        {rows.map((row, i) => (
          <MarqueeRow
            key={i}
            items={row}
            direction={i % 2 ? -1 : 1}
            playing={playing && openIndex === null}
            onOpen={(item) => setOpenIndex(items.indexOf(item))}
          />
        ))}
      </div>
      <Lightbox items={items} index={openIndex} onChange={setOpenIndex} />
    </section>
  );
}

export default GallerySection;
