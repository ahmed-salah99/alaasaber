import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { BriefcaseIcon, ChatIcon, GraduateIcon, PlaneIcon, SchoolIcon } from './Icons';
import { email, whatsappUrl } from '../data/site';
import { useLang } from '../i18n';

const topics = [
  { label: ['فرصة عمل', 'Job opportunity'], Icon: BriefcaseIcon },
  { label: ['تعاون مع مدرسة', 'Working with a school'], Icon: SchoolIcon },
  { label: ['شرح أو متابعة طالب', 'Tutoring a student'], Icon: GraduateIcon },
  { label: ['استفسار آخر', 'Something else'], Icon: ChatIcon },
];
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function ContactForm() {
  const { t } = useLang();
  const deskRef = useRef(null);
  const contextRef = useRef(null);
  const timerRef = useRef(0);
  const [draft, setDraft] = useState({ name: '', message: '' });
  const [topic, setTopic] = useState(null);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);

  const name = draft.name.trim();
  const message = draft.message.trim();
  const done = [name, topic !== null, message].filter(Boolean).length;

  let reply = t('أهلًا بك! ما اسمك؟', 'Hello! What is your name?');
  if (sent) reply = t('اضغط إرسال هناك لتصلني رسالتك.', 'Press send there and it will reach me.');
  else if (name && message) reply = t('رسالتك جاهزة، أطلقها!', 'Your message is ready. Launch it!');
  else if (name && topic !== null) reply = t('جميل، اكتب لي التفاصيل.', 'Great, tell me the details.');
  else if (name) reply = t(`أهلًا ${name.split(/\s+/)[0]}، ما موضوع رسالتك؟`, `Hello ${name.split(/\s+/)[0]}, what is it about?`);

  // عمق بسيط: القرص والصورة يتحركان بقدرين مختلفين مع المؤشر
  useEffect(() => {
    const desk = deskRef.current;
    const context = gsap.context(() => {}, desk);
    contextRef.current = context;
    const stop = () => {
      clearTimeout(timerRef.current);
      context.revert();
    };
    if (calm() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return stop;
    let layers = [];
    context.add(() => {
      layers = [['.desk-disc', -10], ['.desk-person img', 12]].map(([selector, depth]) => [gsap.quickTo(selector, 'x', { duration: 0.9, ease: 'power3' }), depth]);
    });
    const move = (event) => {
      const offset = event.clientX / window.innerWidth - 0.5;
      layers.forEach(([x, depth]) => x(offset * 2 * depth));
    };
    desk.addEventListener('pointermove', move);
    return () => {
      desk.removeEventListener('pointermove', move);
      stop();
    };
  }, []);

  const onType = (event) => {
    const { name: key, value } = event.target;
    setDraft((old) => ({ ...old, [key]: value }));
    setErrors((old) => (old[key] && value.trim() ? { ...old, [key]: undefined } : old));
    setSent(null);
  };

  // الطائرة الورقية مقذوف: تنطلق من الزر وترسم قوسًا حتى تصل إلى الأستاذ
  const launch = (button) => contextRef.current.add(() => {
    const desk = deskRef.current.getBoundingClientRect();
    const from = button.getBoundingClientRect();
    const to = deskRef.current.querySelector('.desk-person img').getBoundingClientRect();
    const x1 = from.left + from.width / 2 - desk.left;
    const y1 = from.top - desk.top;
    const x2 = to.left + to.width * 0.5 - desk.left;
    const y2 = to.top + to.height * 0.45 - desk.top;
    const path = `M${x1} ${y1} Q${(x1 + x2) / 2} ${Math.min(y1, y2) - 320} ${x2} ${y2}`;
    const trail = deskRef.current.querySelector('.desk-trail path');
    trail.setAttribute('d', path);
    const length = trail.getTotalLength();
    const flight = { at: 0 };
    const place = () => {
      const here = trail.getPointAtLength(length * flight.at);
      const near = trail.getPointAtLength(length * Math.min(flight.at + 0.01, 1));
      const back = trail.getPointAtLength(length * Math.max(flight.at - 0.01, 0));
      gsap.set('.desk-plane', { x: here.x, y: here.y, rotation: Math.atan2(near.y - back.y, near.x - back.x) * (180 / Math.PI), scale: 1 - flight.at * 0.45 });
      trail.style.strokeDashoffset = 1 - flight.at;
    };
    place();
    gsap.timeline()
      .set('.desk-plane, .desk-trail', { opacity: 1 })
      .to(flight, { at: 1, duration: 1, ease: 'power1.inOut', onUpdate: place }, 0)
      .to('.desk-plane, .desk-trail', { opacity: 0, duration: 0.35 }, 1)
      .fromTo('.desk-wave', { scale: 1, opacity: 0.9 }, { scale: 1.35, opacity: 0, duration: 0.9, ease: 'power2.out' }, 0.95);
  });

  // الموقع بلا خادم: الفورم يجهّز الرسالة ويفتحها في واتساب أو البريد ليرسلها الزائر بنفسه
  const onSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const found = {};
    if (!name) found.name = t('اكتب اسمك ليعرف الأستاذ علاء من يراسله.', 'Add your name so Alaa knows who is writing.');
    if (!message) found.message = t('اكتب رسالتك قبل الإرسال.', 'Write your message before sending.');
    setErrors(found);
    setSent(null);
    if (found.name || found.message) {
      form.elements[found.name ? 'name' : 'message'].focus();
      return;
    }
    const subject = t(topics[topic ?? 3].label);
    const text = t(
      `السلام عليكم أستاذ علاء،\nأنا ${name}.\nالموضوع: ${subject}\n\n${message}`,
      `Hello Mr Alaa,\nI am ${name}.\nSubject: ${subject}\n\n${message}`,
    );
    const button = event.nativeEvent.submitter ?? form.querySelector('.launch');
    const byEmail = button.value === 'email';
    const href = byEmail
      ? `mailto:${email}?subject=${encodeURIComponent(`${subject}: ${name}`)}&body=${encodeURIComponent(text)}`
      : `${whatsappUrl}?text=${encodeURIComponent(text)}`;
    const open = () => {
      if (byEmail) window.location.href = href;
      else window.open(href, '_blank', 'noopener,noreferrer');
      setSent({ href, byEmail });
    };
    clearTimeout(timerRef.current);
    if (calm()) {
      open();
    } else {
      launch(button);
      timerRef.current = setTimeout(open, 950); // نترك الطائرة تصل أولًا
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="desk" ref={deskRef}>
        <div className="desk-side" aria-hidden="true">
          <div className="desk-disc">
            <i className="desk-wave" />
            <svg viewBox="-110 -110 220 220">
              <circle r="104" className="ring-track" />
              <circle r="104" className="ring-done" pathLength="3" strokeDasharray={`${done} 3`} transform="rotate(-90)" />
            </svg>
            <span className="desk-orbit"><b /></span>
          </div>
          <div className="desk-person"><img src="/images/teacher-portrait.webp" width="892" height="1210" alt="" loading="lazy" /></div>
          <div className="desk-reply">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={reply} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }}>{reply}</motion.p>
            </AnimatePresence>
          </div>
        </div>

        <form className="desk-form" onSubmit={onSubmit} noValidate>
          <h3>{t('أطلق رسالتك', 'Launch your message')}</h3>

          <div className="float-field">
            <input id="contact-name" name="name" type="text" autoComplete="name" placeholder=" " value={draft.name} onChange={onType} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} />
            <label htmlFor="contact-name">{t('اسمك', 'Your name')}</label>
          </div>
          {errors.name && <p className="field-error" id="name-error">{errors.name}</p>}

          <fieldset>
            <legend>{t('موضوع الرسالة', 'What is it about?')}</legend>
            <div className="topic-tiles">
              {topics.map(({ label, Icon }, i) => (
                <label key={label[0]}>
                  <input type="radio" name="topic" value={t(label)} checked={topic === i} onChange={() => { setTopic(i); setSent(null); }} />
                  {topic === i && <motion.i layoutId="topic-mark" transition={{ type: 'spring', stiffness: 420, damping: 38 }} />}
                  <span><Icon />{t(label)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="float-field">
            <textarea id="contact-message" name="message" rows="4" placeholder=" " value={draft.message} onChange={onType} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} />
            <label htmlFor="contact-message">{t('رسالتك', 'Your message')}</label>
          </div>
          {errors.message && <p className="field-error" id="message-error">{errors.message}</p>}

          <div className="desk-actions">
            <button type="submit" value="whatsapp" className="launch"><span>{t('أرسل عبر واتساب', 'Send on WhatsApp')}</span><PlaneIcon /></button>
            <button type="submit" value="email" className="by-email">{t('أو أرسلها بالبريد', 'Or send it by email')}</button>
          </div>
          <p className="form-status" role="status">
            {sent && (sent.byEmail
              ? t('رسالتك جاهزة في برنامج البريد. اضغط إرسال هناك لتصل.', 'Your message is ready in your email app. Press send there to deliver it.')
              : <>{t('رسالتك جاهزة في واتساب، اضغط إرسال هناك لتصل.', 'Your message is ready in WhatsApp. Press send there to deliver it.')} <a href={sent.href} target="_blank" rel="noopener noreferrer">{t('لم يفتح؟ افتحه من هنا', 'Did not open? Open it here')}</a></>)}
          </p>
        </form>

        <svg className="desk-trail" aria-hidden="true"><path pathLength="1" /></svg>
        <span className="desk-plane" aria-hidden="true"><svg viewBox="-24 -24 48 48" width="64" height="64"><path d="M22 0-20-17-11 0z" fill="#fff" /><path d="M22 0-20 17-11 0z" fill="#ec9f42" /></svg></span>
      </div>
    </MotionConfig>
  );
}

export default ContactForm;
