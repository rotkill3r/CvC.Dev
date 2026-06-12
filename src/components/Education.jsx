import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { locales } from '../data/locales'
import AnimatedTitle from './AnimatedTitle'

export default function Education({ education, lang }) {
  const { ref, isVisible } = useScrollReveal()
  const txt = locales[lang].education

  return (
    <section ref={ref} className="section education" id="education" aria-label={txt.ariaLabel}>
      <AnimatedTitle>
        <h2 className="section__title">{txt.title}</h2>
      </AnimatedTitle>

      <div className="education__grid">
        {education.map((item, i) => (
          <motion.div
            key={item.id}
            className="education-card"
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <div className="education-card__icon" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
            </div>
            <div className="education-card__body">
              <span className="tag">{item.type[lang]}</span>
              <h3 className="education-card__degree">{item.degree[lang]}</h3>
              <p className="education-card__institution">{item.institution}</p>
              <p className="education-card__date">{item.startDate} – {item.endDate}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <style>{`
        .education__grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: var(--space-lg);
          max-width: 800px;
          margin: 0 auto;
        }

        .education-card {
          display: flex;
          gap: var(--card-gap);
          background: var(--bg-card);
          border-radius: var(--radius-md);
          padding: var(--card-padding);
          border: 1px solid var(--border);
          transition: transform 0.25s, box-shadow 0.25s;
        }

        .education-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }

        .education-card__icon {
          flex-shrink: 0;
          width: 48px;
          height: 48px;
          background: var(--accent-light);
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-hover);
        }

        .education-card__body {
          flex: 1;
        }

        .education-card__degree {
          font-size: 1.15rem;
          font-weight: 600;
          color: var(--text-primary);
          margin: var(--card-gap-xs) 0 4px;
        }

        .education-card__institution {
          font-size: var(--card-body);
          color: var(--text-secondary);
          margin-bottom: 2px;
        }

        .education-card__date {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        @media (max-width: 768px) {
          .education__grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 480px) {
          .education-card {
            flex-direction: column;
            align-items: flex-start;
            padding: var(--card-padding-sm);
            gap: var(--card-gap-sm);
          }
          .education-card__icon {
            width: 40px;
            height: 40px;
          }
          .education-card__degree {
            font-size: 0.95rem;
          }
        }
      `}</style>
    </section>
  )
}
