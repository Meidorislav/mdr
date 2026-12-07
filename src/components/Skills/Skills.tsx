import { useTranslation } from 'react-i18next';
import styles from '../About/About.module.css';

const Skills = () => {
  const { t } = useTranslation();

  return (
    <section id="skills" className={styles.group} aria-labelledby="skills-title">
      <h3 id="skills-title" className={styles.label}>{t('skills.title')}</h3>
      <div className={styles.skillList}>
        <p>Go, Python, SQL, REST API, WebSocket, PostgreSQL, Redis, Kafka, Docker, GitHub Actions, Git, Linux</p>
        <p>{t('skills.spoken')}</p>
      </div>
    </section>
  );
};

export default Skills;
