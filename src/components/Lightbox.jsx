import { useEffect, useRef } from 'react';
import { CloseIcon, LeftIcon, RightIcon } from './Icons';

// items: [{ src, title }]، index: رقم الصورة المفتوحة أو null
function Lightbox({ items, index, onChange }) {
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
    if (event.key === 'ArrowLeft') go(1);
    if (event.key === 'ArrowRight') go(-1);
  };

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      data-lenis-prevent
      aria-label={open ? items[index].title : undefined}
      onClose={() => onChange(null)}
      onKeyDown={onKeyDown}
      onClick={(event) => event.target === event.currentTarget && onChange(null)}
    >
      {open && (
        <>
          <img key={items[index].src} src={items[index].src} alt={items[index].title} />
          <div className="lightbox-bar">
            {many && (
              <button type="button" onClick={() => go(-1)} aria-label="الصورة السابقة"><RightIcon /></button>
            )}
            <p>
              {items[index].title}
              {many && <span>{index + 1} من {items.length}</span>}
            </p>
            {many && (
              <button type="button" onClick={() => go(1)} aria-label="الصورة التالية"><LeftIcon /></button>
            )}
          </div>
          <button type="button" className="lightbox-close" onClick={() => onChange(null)} aria-label="إغلاق الصورة">
            <CloseIcon />
          </button>
        </>
      )}
    </dialog>
  );
}

export default Lightbox;
