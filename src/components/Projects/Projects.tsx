import { useTranslation } from 'react-i18next';
import styles from './Projects.module.css';

const projects = [
  { key: 'isc', href: 'https://github.com/Meidorislav/isc-knowledge-base', note: 'wip' },
  { key: 'pos', href: 'https://github.com/pos-term/term-emulator' },
  { key: 'c4', href: 'https://github.com/Meidorislav/c4-forge', note: 'wip' },
  { key: 'mem', href: 'https://github.com/Meidorislav/mem' },
  { key: 'who-among-you', href: 'https://github.com/Meidorislav/who-among-you' },
  { key: 'storefront', note: 'firstPlace' },
  { key: 'purr-case', href: 'https://github.com/Meidorislav/purr-case', note: 'secondPlace' },
] as const;

const Projects = () => {
  const { t } = useTranslation();

  return (
    <ul className={styles.projects}>
      {projects.map((project) => {
        const name = t(`projects.${project.key}.name`);
        return (
          <li key={project.key} className={styles.project}>
            <h3 className={styles.projectName}>
              {'href' in project ? (
                <a href={project.href} target="_blank" rel="noreferrer">
                  {name} <span aria-hidden="true">↗</span>
                </a>
              ) : name}
            </h3>
            <p className={styles.description}>{t(`projects.${project.key}.description`)}</p>
            {'note' in project && <p className={styles.note}>{t(`projects.notes.${project.note}`)}</p>}
          </li>
        );
      })}
    </ul>
  );
};

export default Projects;
