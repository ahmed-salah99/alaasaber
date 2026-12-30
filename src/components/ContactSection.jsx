import { useState } from 'react';
import { FacebookLogo, GmailLogo, WhatsAppIcon, WhatsAppLogo } from './Icons';
import { cvUrl, email, whatsappUrl } from '../data/site';

const contactLinks = [
  { label: 'واتساب السعودية', value: '0599 848 952', href: whatsappUrl, Logo: WhatsAppLogo },
  { label: 'واتساب مصر', value: '01031 413 098', href: 'https://wa.me/201031413098', Logo: WhatsAppLogo },
  { label: 'البريد الإلكتروني', value: email, href: `mailto:${email}`, Logo: GmailLogo },
  { label: 'فيسبوك', value: 'الصفحة الشخصية', href: 'https://www.facebook.com/share/19h48LjzUR/', Logo: FacebookLogo },
];

const topics = ['فرصة عمل', 'تعاون مع مدرسة', 'شرح أو متابعة طالب', 'استفسار آخر'];

function ContactSection() {
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState('');

  // الموقع بلا خادم: الفورم يجهّز الرسالة ويفتحها في واتساب أو البريد ليرسلها الزائر بنفسه
  const onSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const name = data.name.trim();
    const message = data.message.trim();
    const found = {};
    if (!name) found.name = 'اكتب اسمك ليعرف الأستاذ علاء من يراسله.';
    if (!message) found.message = 'اكتب رسالتك قبل الإرسال.';
    setErrors(found);
    setSent('');
    if (found.name || found.message) {
      form.elements[found.name ? 'name' : 'message'].focus();
      return;
    }
    const text = `السلام عليكم أستاذ علاء،\nأنا ${name}.\nالموضوع: ${data.topic}\n\n${message}`;
    if (event.nativeEvent.submitter?.value === 'email') {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(`${data.topic}: ${name}`)}&body=${encodeURIComponent(text)}`;
      setSent('رسالتك جاهزة في برنامج البريد. اضغط إرسال هناك لتصل.');
    } else {
      window.open(`${whatsappUrl}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
      setSent('رسالتك جاهزة في واتساب. اضغط إرسال هناك لتصل.');
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <div>
          <h2 data-rise>تواصل مع الأستاذ علاء</h2>
          <p className="contact-intro">لفرص العمل والتعاون مع المدارس، أو لأي سؤال عن شرح الفيزياء.</p>
          <ul className="contact-list">
            {contactLinks.map(({ label, value, href, Logo }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  <Logo />
                  <span>{label}<bdi>{value}</bdi></span>
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn-line" href={cvUrl} target="_blank" rel="noopener noreferrer">افتح السيرة الذاتية (PDF)</a>
        </div>

        <form className="contact-form" onSubmit={onSubmit} noValidate>
          <h3>اكتب رسالتك</h3>
          <div className="field">
            <label htmlFor="contact-name">الاسم</label>
            <input id="contact-name" name="name" type="text" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} />
            {errors.name && <p className="field-error" id="name-error">{errors.name}</p>}
          </div>
          <fieldset>
            <legend>الموضوع</legend>
            <div className="topics">
              {topics.map((topic, i) => (
                <label key={topic}>
                  <input type="radio" name="topic" value={topic} defaultChecked={i === 0} />
                  <span>{topic}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="field">
            <label htmlFor="contact-message">الرسالة</label>
            <textarea id="contact-message" name="message" rows="5" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} />
            {errors.message && <p className="field-error" id="message-error">{errors.message}</p>}
          </div>
          <div className="form-actions">
            <button type="submit" value="whatsapp" className="btn btn-glow"><WhatsAppIcon /> أرسل عبر واتساب</button>
            <button type="submit" value="email" className="btn btn-line">أرسل بالبريد</button>
          </div>
          <p className="form-status" role="status">{sent}</p>
        </form>
      </div>
    </section>
  );
}

export default ContactSection;
