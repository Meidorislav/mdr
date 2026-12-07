import { useTranslation } from 'react-i18next';
import styles from './Experience.module.css';

const jobs = ['avangard', 'isc'] as const;

const Experience = () => {
  const { t } = useTranslation();

  return (
    <ul className={styles.jobs}>
      {jobs.map((job) => (
        <li key={job} className={styles.job}>
          <div className={styles.meta}>
            <p className={styles.position}>{t(`experience.${job}.position`)}</p>
            <p className={styles.date}>{t(`experience.${job}.date`)}</p>
          </div>
          <h2 className={styles.company}>{t(`experience.${job}.company`)}</h2>
          <p className={styles.description}>{t(`experience.${job}.description`)}</p>
        </li>
      ))}
    </ul>
  );
};

export default Experience;
