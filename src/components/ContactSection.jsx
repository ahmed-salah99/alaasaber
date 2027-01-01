import { useEffect, useRef, useState } from 'react';
import { CheckIcon, CopyIcon, FacebookLogo, GmailLogo, WhatsAppLogo } from './Icons';
import ContactForm from './ContactForm';
import { contacts, cvUrl } from '../data/site';
import { useLang } from '../i18n';

const logos = { whatsapp: WhatsAppLogo, email: GmailLogo, facebook: FacebookLogo };

function Channel({ kind, label, value, href, copy }) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  const Logo = logos[kind];
  useEffect(() => () => clearTimeout(timer.current), []);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(copy);
    } catch {
      return; // المتصفح منع النسخ: الرقم ظاهر ويمكن تحديده
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <li>
      <a href={href} target="_blank" rel="noopener noreferrer">
        <Logo />
        <span>{t(label)}<bdi>{t(value)}</bdi></span>
      </a>
      {copy && (
        <button type="button" className={`copy ${copied ? 'is-copied' : ''}`} onClick={onCopy} aria-label={`${t('انسخ', 'Copy')} ${t(label)}`}>
          {copied ? <CheckIcon /> : <CopyIcon />}
          <span role="status">{copied ? t('تم النسخ', 'Copied') : t('نسخ', 'Copy')}</span>
        </button>
      )}
    </li>
  );
}

function ContactSection() {
  const { t } = useLang();
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="contact-head">
          <div>
            <h2 data-rise>{t('تواصل مع الأستاذ علاء', 'Get in touch with Alaa')}</h2>
            <p className="contact-intro">{t('لفرص العمل والتعاون مع المدارس، أو لأي سؤال عن شرح الفيزياء.', 'For job opportunities, working with schools, or any question about physics lessons.')}</p>
          </div>
          <a className="btn btn-line" href={cvUrl} target="_blank" rel="noopener noreferrer">{t('افتح السيرة الذاتية (PDF)', 'Open the CV (PDF, Arabic)')}</a>
        </div>
        <ContactForm />
        <ul className="contact-list">
          {contacts.map((item) => <Channel key={item.href} {...item} />)}
        </ul>
      </div>
    </section>
  );
}

export default ContactSection;
