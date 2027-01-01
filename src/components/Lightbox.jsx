import { useEffect, useRef } from 'react';
import { CloseIcon, LeftIcon, RightIcon } from './Icons';
import { useLang } from '../i18n';

// items: [{ src, title }]، index: رقم الصورة المفتوحة أو null
function Lightbox({ items, index, onChange }) {
  const { t } = useLang();
  const dialogRef = useRef(null);
  const open = index !== null;
  const many = items.length > 1;
  const go = (step) => onChange((index + step + items.length) % items.length);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.documentElement.classList.toggle('is-locked', open);
    return () => document.documentElement.classList.remove('is-locked');
  }, [open]);

  const onKeyDown = (event) => {
    if (!many) return;
    if (event.key === 'ArrowLeft') go(t(1, -1));
    if (event.key === 'ArrowRight') go(t(-1, 1));
  };

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      data-lenis-prevent
      aria-label={open ? t(items[index].title) : undefined}
      onClose={() => onChange(null)}
      onKeyDown={onKeyDown}
      onClick={(event) => event.target === event.currentTarget && onChange(null)}
    >
      {open && (
        <>
          <img key={items[index].src} src={items[index].src} alt={t(items[index].title)} />
          <div className="lightbox-bar">
            {many && (
              <button type="button" onClick={() => go(-1)} aria-label={t('الصورة السابقة', 'Previous photo')}><RightIcon /></button>
            )}
            <p>
              {t(items[index].title)}
              {many && <span>{index + 1} {t('من', 'of')} {items.length}</span>}
            </p>
            {many && (
              <button type="button" onClick={() => go(1)} aria-label={t('الصورة التالية', 'Next photo')}><LeftIcon /></button>
            )}
          </div>
          <button type="button" className="lightbox-close" onClick={() => onChange(null)} aria-label={t('إغلاق الصورة', 'Close photo')}>
            <CloseIcon />
          </button>
        </>
      )}
    </dialog>
  );
}

export default Lightbox;
