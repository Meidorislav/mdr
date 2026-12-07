import { useTranslation } from 'react-i18next';
import styles from './About.module.css';

const jobs = ['avangard', 'isc'] as const;

const Experience = () => {
  const { t } = useTranslation();

  return (
    <section id="experience" className={styles.group} aria-labelledby="experience-title">
      <h3 id="experience-title" className={styles.label}>{t('experience.title')}</h3>
      <ul className={styles.entries}>
        {jobs.map((job) => (
          <li key={job} className={styles.entry}>
            <div className={styles.entryHeading}>
              <h4>{t(`experience.${job}.position`)} · {t(`experience.${job}.company`)}</h4>
              <span className={styles.date}>{t(`experience.${job}.date`)}</span>
            </div>
            <p>{t(`experience.${job}.description`)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Experience;
