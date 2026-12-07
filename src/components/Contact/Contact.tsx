import { useTranslation } from 'react-i18next';
import styles from './Contact.module.css';

const email = 'meidorislav@gmail.com';

const socials = [
  { name: 'GitHub', href: 'https://github.com/Meidorislav' },
  { name: 'Telegram', href: 'https://t.me/meidorislav' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/meidorislav' },
];

const resumes = [
  { language: 'en', href: '/cv_en.pdf' },
  { language: 'ru', href: '/cv_ru.pdf' },
] as const;

const Contact = () => {
  const { t } = useTranslation();

  return (
    <div className={styles.contact}>
      <h1 data-reveal>{t('navigation.contact')}</h1>
      <a className={styles.email} data-reveal="details" href={`mailto:${email}`}>{email}</a>
      <div className={styles.links} data-reveal="details">
        <ul className={styles.socials} aria-label={t('contacts.socials')}>
          {socials.map(({ name, href }) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noreferrer">
                {name} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
        <ul id="cv" className={styles.resumes} aria-label={t('navigation.cv')}>
          {resumes.map(({ language, href }) => (
            <li key={language}>
              <a href={href} target="_blank" rel="noreferrer">
                <span className={styles.resumeLabel}>{t(`contacts.cv.${language}`)}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Contact;
