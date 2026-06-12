import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import ProjectBadge from './ProjectBadge'
import { locales } from '../data/locales'
import AnimatedTitle from './AnimatedTitle'

function ProjectCard({ project, index, lang }) {
  const { ref, isVisible } = useScrollReveal()

  return (
    <motion.article
      ref={ref}
      className="project-card"
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className="project-card__header">
        <h3 className="project-card__title">{project.title[lang]}</h3>
        <span className="project-card__year">{project.year[lang]}</span>
      </div>
      <div className="project-card__tech">
        {project.tech.map(t => (
          <ProjectBadge key={t} label={t} />
        ))}
      </div>
      <ul className="project-card__highlights">
        {project.highlights.map((h, i) => (
          <li key={i}>{h[lang]}</li>
        ))}
      </ul>

      {project.links && project.links.length > 0 && (
        <div className="project-card__links">
          {project.links.map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__link"
              aria-label={`${link.label} - ${project.title[lang]}`}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
              {link.label}
            </a>
          ))}
        </div>
      )}
    </motion.article>
  )
}

export default function Projects({ projects, lang }) {
  const { ref } = useScrollReveal()
  const txt = locales[lang].projects

  return (
    <section ref={ref} className="section projects" id="projects" aria-label={txt.ariaLabel}>
      <AnimatedTitle>
        <h2 className="section__title">{txt.title}</h2>
      </AnimatedTitle>

      <div className="projects__grid">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} lang={lang} />
        ))}
      </div>

      <style>{`
        .projects__grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
          gap: var(--space-lg);
        }

        .project-card {
          background: var(--bg-card);
          border-radius: var(--radius-lg);
          padding: var(--space-xl);
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
          transition: transform 0.3s, box-shadow 0.3s;
          display: flex;
          flex-direction: column;
        }

        .project-card:hover {
          transform: translateY(-4px) scale(1.01);
          box-shadow: var(--shadow-lg);
        }

        .project-card__header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: var(--space-md);
        }

        .project-card__title {
          font-family: var(--font-display);
          font-size: 1.3rem;
          color: var(--text-primary);
        }

        .project-card__year {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .project-card__tech {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: var(--space-md);
        }

        .project-card__highlights {
          list-style: none;
          padding: 0;
          flex: 1;
        }

        .project-card__highlights li {
          position: relative;
          padding-left: 16px;
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: var(--card-gap-sm);
        }

        .project-card__highlights li::before {
          content: '›';
          position: absolute;
          left: 0;
          color: var(--accent-hover);
          font-weight: 700;
        }

        .project-card__links {
          display: flex;
          gap: var(--space-sm);
          margin-top: var(--space-md);
          padding-top: var(--space-md);
          border-top: 1px solid var(--border);
        }

        .project-card__link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--accent-hover);
          padding: 6px 14px;
          border-radius: var(--radius-sm);
          background: var(--accent-light);
          transition: all 0.2s;
          text-decoration: none;
        }

        .project-card__link:hover {
          background: var(--accent-hover);
          color: #fff;
        }

        @media (max-width: 768px) {
          .projects__grid {
            grid-template-columns: 1fr;
          }
          .project-card {
            padding: var(--space-lg);
          }
          .project-card__header {
            flex-direction: column;
            gap: 4px;
          }
          .project-card__title {
            font-size: 1.1rem;
          }
        }

        @media (max-width: 480px) {
          .project-card {
            padding: var(--space-md);
          }
          .project-card__highlights li {
            font-size: 0.85rem;
          }
          .project-card__links {
            flex-direction: column;
          }
        }
      `}</style>
    </section>
  )
}
