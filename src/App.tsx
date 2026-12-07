import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Bio from './components/About/Bio';
import Education from './components/About/Education';
import Contact from './components/Contact/Contact';
import Experience from './components/Experience/Experience';
import Header from './components/Header/Header';
import Projects from './components/Projects/Projects';
import Skills from './components/Skills/Skills';
import { usePageTransition } from './hooks/usePageTransition';
import styles from './App.module.css';

const experiencePath = '/experience';

const sections = [
  { key: 'projects', path: '/work' },
  { key: 'experience', path: experiencePath },
  { key: 'bio', path: '/about' },
  { key: 'contact', path: '/contact' },
] as const;

const legacyLinks = new Map([
  ['#projects', '/work'],
  ['#bio', '/about'],
  ['#experience', experiencePath],
  ['#education', '/about#education'],
  ['#skills', '/about#skills'],
  ['#contact', '/contact'],
  ['#cv', '/contact#cv'],
]);

const normalizeLocation = (location: URL) => {
  const pathname = location.pathname.replace(/\/$/, '');
  const destination = pathname === '/about' && location.hash === '#experience'
    ? experiencePath
    : !pathname ? legacyLinks.get(location.hash) : undefined;
  if (!destination) return location;

  const url = new URL(destination, location.origin);
  url.search = location.search;
  return url;
};

const App = () => {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage ?? 'en';
  const { location, curtainRef, handlePageClick } = usePageTransition(normalizeLocation);
  const pathname = location.pathname.replace(/\/$/, '');
  const section = sections.find(({ path }) => path === pathname)?.key;
  const pageTitle = section
    ? `${t(`navigation.${section}`)} · ${t('profile.name')}`
    : t('profile.pageTitle');

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = pageTitle;
  }, [language, pageTitle]);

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
      <div ref={curtainRef} className={styles.curtain} data-tone="dark" aria-hidden="true" />
      <main key={pathname} id="main" tabIndex={-1}>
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
        {section === 'experience' && (
          <div className={styles.work}>
            <h1 className={styles.workTitle} data-reveal>{t('experience.title')}</h1>
            <div data-reveal="details"><Experience /></div>
          </div>
        )}
        {section === 'bio' && (
          <div className={styles.about}>
            <h1 className={styles.aboutTitle} data-reveal>{t('navigation.bio')}</h1>
            <div data-reveal="details">
              <Bio />
              <a className={styles.aboutExperienceLink} href={experiencePath} data-page-link>
                <span>{t('experience.title')}</span> <span aria-hidden="true">→</span>
              </a>
            </div>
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
