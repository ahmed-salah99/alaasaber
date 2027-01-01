import { useEffect, useState } from 'react';
import { UpIcon, WhatsAppIcon } from './Icons';
import { whatsappUrl } from '../data/site';
import { useLang } from '../i18n';

function FloatingActions() {
  const { t } = useLang();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const contact = document.getElementById('contact');
      // يختفي في قسم التواصل حتى لا يغطي الفورم
      const atContact = contact && contact.getBoundingClientRect().top < window.innerHeight * 0.6;
      setVisible(window.scrollY > window.innerHeight && !atContact);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`floating-actions ${visible ? 'show' : ''}`}>
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="floating-whatsapp" aria-label={t('تواصل عبر واتساب', 'Chat on WhatsApp')}>
        <WhatsAppIcon />
      </a>
      <a href="#top" className="back-to-top" aria-label={t('الرجوع لأعلى الصفحة', 'Back to top')}>
        <UpIcon />
      </a>
    </div>
  );
}

export default FloatingActions;
