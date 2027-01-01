import PendulumWave from './PendulumWave';
import { UpIcon, WhatsAppIcon } from './Icons';
import { contacts, cvUrl, navItems, whatsappUrl } from '../data/site';
import { useLang } from '../i18n';

function Footer() {
  const { t } = useLang();
  return (
    <footer className="site-footer">
      <PendulumWave />
      <div className="wrap footer-main">
        <div className="footer-brand">
          <strong>{t('علاء صابر', 'Alaa Saber')}</strong>
          <p>{t('معلم فيزياء للمرحلة الثانوية في الدمام، المملكة العربية السعودية.', 'Secondary school physics teacher in Dammam, Saudi Arabia.')}</p>
          <div className="footer-actions">
            <a className="btn btn-glow" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> {t('راسله على واتساب', 'Message him on WhatsApp')}</a>
            <a className="btn btn-line" href={cvUrl} target="_blank" rel="noopener noreferrer">{t('السيرة الذاتية', 'CV (PDF, Arabic)')}</a>
          </div>
        </div>
        <nav aria-label={t('روابط أسفل الصفحة', 'Footer links')}>
          <h2>{t('أقسام الموقع', 'Explore')}</h2>
          <ul className="footer-nav">
            {navItems.map(({ id, label }) => <li key={id}><a href={`#${id}`}>{t(label)}</a></li>)}
          </ul>
        </nav>
        <div>
          <h2>{t('التواصل', 'Contact')}</h2>
          <ul className="footer-contact">
            {contacts.map(({ href, label, value }) => (
              <li key={href}><a href={href} target="_blank" rel="noopener noreferrer"><span>{t(label)}</span> <bdi>{t(value)}</bdi></a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap footer-end">
        <p>{t(`© ${new Date().getFullYear()} علاء صابر أحمد. جميع الحقوق محفوظة.`, `© ${new Date().getFullYear()} Alaa Saber Ahmed. All rights reserved.`)}</p>
        <a href="#top">{t('لأعلى الصفحة', 'Back to top')} <UpIcon /></a>
      </div>
    </footer>
  );
}

export default Footer;
