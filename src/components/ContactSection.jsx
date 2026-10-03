import Facebook from '@mui/icons-material/Facebook';
import Email from '@mui/icons-material/Email';
import WhatsApp from '@mui/icons-material/WhatsApp';

const contactLinks = [
  { country: 'السعودية', value: '0599 848 952', href: 'https://wa.me/966599848952', icon: WhatsApp },
  { country: 'مصر', value: '01031 413 098', href: 'https://wa.me/201031413098', icon: WhatsApp },
  { country: 'البريد الإلكتروني', value: 'azab45015@gmail.com', href: 'mailto:azab45015@gmail.com', icon: Email },
  { country: 'فيسبوك', value: 'تابع الصفحة الشخصية', href: 'https://www.facebook.com/share/19h48LjzUR/', icon: Facebook },
];

function ContactSection() {
  return (
    <section className="cta" id="contact">
      <div className="wrap">
        <h2>للتواصل بشأن فرص العمل والتعاون مع المدارس</h2>
        <p>يسعدني استقبال استفسارات المدارس ومسؤولي التوظيف ومناقشة فرص الانضمام إلى فريقكم التعليمي.</p>

        <div className="contact-grid reveal-stagger">
          {contactLinks.map((item) => (
            <a className="contact-card" href={item.href} target="_blank" rel="noopener" key={item.country}>
              <span className="c-icon"><item.icon aria-hidden="true" /></span>
              <span className="c-text">
                <strong>{item.country}</strong>
                <span dir="ltr">{item.value}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
