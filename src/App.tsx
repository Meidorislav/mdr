import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Bio from './components/About/Bio';
import Education from './components/About/Education';
import Experience from './components/About/Experience';
import Contact from './components/Contact/Contact';
import Header from './components/Header/Header';
import Projects from './components/Projects/Projects';
import Skills from './components/Skills/Skills';
import { usePageTransition } from './hooks/usePageTransition';
import styles from './App.module.css';

const sections = [
  { key: 'projects', path: '/work' },
  { key: 'bio', path: '/about' },
  { key: 'contact', path: '/contact' },
] as const;

const legacyLinks = new Map([
  ['#projects', '/work'],
  ['#bio', '/about'],
  ['#experience', '/about#experience'],
  ['#education', '/about#education'],
  ['#skills', '/about#skills'],
  ['#contact', '/contact'],
  ['#cv', '/contact#cv'],
]);

const getLegacyDestination = () => {
  if (window.location.pathname !== '/') return;
  const destination = legacyLinks.get(window.location.hash);
  if (!destination) return;

  const url = new URL(destination, window.location.origin);
  url.search = window.location.search;
  return url;
};

const initialDestination = getLegacyDestination();
if (initialDestination) window.history.replaceState(window.history.state, '', initialDestination);

const pathname = window.location.pathname.replace(/\/$/, '');
const section = sections.find(({ path }) => path === pathname)?.key;

const App = () => {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage ?? 'en';
  const tone = section === 'bio' ? 'light' : 'dark';
  const { curtainRef, handlePageClick } = usePageTransition(tone);
  const pageTitle = section
    ? `${t(`navigation.${section}`)} · ${t('profile.name')}`
    : t('profile.pageTitle');

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = pageTitle;
  }, [language, pageTitle]);

  useEffect(() => {
    if (section) return;

    const handleLegacyLink = () => {
      const destination = getLegacyDestination();
      if (destination) window.location.replace(destination);
    };

    window.addEventListener('hashchange', handleLegacyLink);
    return () => window.removeEventListener('hashchange', handleLegacyLink);
  }, []);

  useEffect(() => {
    const fragment = window.location.hash;
    if (!fragment) return;

    let active = true;
    void document.fonts.ready.then(() => {
      if (active && window.location.hash === fragment) {
        document.getElementById(fragment.slice(1))?.scrollIntoView({ behavior: 'instant' });
      }
    });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className={styles.page} data-page={section ?? 'home'} onClick={handlePageClick}>
      <a className="skip-link" href="#main">{t('navigation.skip')}</a>
      <Header showHome={Boolean(section)} />
      <div ref={curtainRef} className={styles.curtain} data-tone={tone} aria-hidden="true" />
      <main id="main" tabIndex={-1}>
        {!section && (
          <div className={styles.landing}>
            <div className={styles.intro} data-reveal="details">
              <h1 className={styles.name}>{t('profile.name')}</h1>
              <p className={styles.role}>{t('profile.role')}</p>
              <p className={styles.location}>{t('contacts.perm')}</p>
            </div>
            <nav aria-label={t('navigation.label')} className={styles.heroNav}>
              <ul>
                {sections.map(({ key, path }) => (
                  <li key={key} data-reveal>
                    <a className={styles.navLink} href={path} data-page-link>
                      <span className={styles.navRegular}>{t(`navigation.${key}`)}</span>
                      <span className={styles.navItalic} aria-hidden="true">{t(`navigation.${key}`)}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        )}
        {section === 'projects' && (
          <div className={styles.work}>
            <h1 className={styles.workTitle} data-reveal>{t('navigation.projects')}</h1>
            <div data-reveal="details"><Projects /></div>
          </div>
        )}
        {section === 'bio' && (
          <div className={styles.about}>
            <h1 className={styles.aboutTitle} data-reveal>{t('navigation.bio')}</h1>
            <div data-reveal="details"><Bio /></div>
            <Experience />
            <Education />
            <Skills />
          </div>
        )}
        {section === 'contact' && <Contact />}
      </main>
    </div>
  );
};

export default App;
