import { useTranslation } from 'react-i18next';
import styles from './About.module.css';

const Bio = () => {
  const { t } = useTranslation();

  return <p className={styles.lead}>{t('bio.text')}</p>;
};

export default Bio;
