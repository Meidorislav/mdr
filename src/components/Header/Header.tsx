import { useTranslation } from 'react-i18next';
import styles from './Header.module.css';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'ru', name: 'Русский' },
] as const;

const Header = ({ showHome }: { showHome: boolean }) => {
  const { t, i18n } = useTranslation();

  return (
    <header className={styles.header}>
      {showHome && (
        <a className={styles.home} href="/" data-page-link>
          <span className={styles.homeArrow} aria-hidden="true">←</span> {t('navigation.home')}
        </a>
      )}
      <div className={styles.actions}>
        {!showHome && (
          <a className={styles.cv} href="/contact#cv" data-page-link>{t('navigation.cv')}</a>
        )}
        <div role="group" aria-label={t('navigation.language')} className={styles.languages}>
          {languages.map(({ code, name }) => (
            <button
              key={code}
              type="button"
              lang={code}
              aria-label={name}
              aria-pressed={i18n.resolvedLanguage === code}
              onClick={() => void i18n.changeLanguage(code)}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
