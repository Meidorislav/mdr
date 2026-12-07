import { useTranslation } from 'react-i18next';
import styles from './About.module.css';

const education = ['pnrpu', 'prr', 'xsolla'] as const;

const Education = () => {
  const { t } = useTranslation();

  return (
    <section id="education" className={styles.group} aria-labelledby="education-title">
      <h3 id="education-title" className={styles.label}>{t('education.title')}</h3>
      <ul className={styles.entries}>
        {education.map((item) => (
          <li key={item} className={styles.entryHeading}>
            <span>{t(`education.${item}.name`)}</span>
            <span className={styles.date}>{t(`education.${item}.date`)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Education;
