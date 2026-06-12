import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { locales } from '../data/locales'
import AnimatedTitle from './AnimatedTitle'

function TimelineCard({ exp, index, lang }) {
  const { ref, isVisible } = useScrollReveal()

  return (
    <motion.div
      ref={ref}
      className="timeline-card"
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className="timeline-card__header">
        <span className="tag">{exp.type[lang]}</span>
        <span className="timeline__date">{exp.startDate} – {typeof exp.endDate === 'string' ? exp.endDate : exp.endDate[lang]}</span>
      </div>
      <h3 className="timeline-card__role">{exp.role[lang]}</h3>
      <p className="timeline-card__company">{exp.company} · {exp.location[lang]}</p>
      <ul className="timeline-card__highlights">
        {exp.highlights.map((h, i) => (
          <li key={i}>{h[lang]}</li>
        ))}
      </ul>
    </motion.div>
  )
}

export default function Experience({ experience, lang }) {
  const { ref } = useScrollReveal()
  const txt = locales[lang].experience

  return (
    <section ref={ref} className="section experience" id="experience" aria-label={txt.ariaLabel}>
      <AnimatedTitle>
        <h2 className="section__title">{txt.title}</h2>
      </AnimatedTitle>

      <div className="timeline">
        {experience.map((exp, i) => (
          <div key={exp.id} className="timeline-item">
            <div className="timeline__dot" aria-hidden="true" />
            <TimelineCard exp={exp} index={i} lang={lang} />
          </div>
        ))}
      </div>

      <style>{`
        .timeline {
          position: relative;
          max-width: 800px;
          margin: 0 auto;
        }

        .timeline::before {
          content: '';
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 2px;
          background: var(--border);
          transform: translateX(-50%);
        }

        .timeline-item {
          position: relative;
          width: 50%;
          padding: var(--space-lg) 0;
          margin-left: auto;
        }

        .timeline-item:nth-child(odd) {
          margin-left: 0;
          padding-right: var(--space-2xl);
        }

        .timeline-item:nth-child(even) {
          padding-left: var(--space-2xl);
        }

        .timeline__dot {
          position: absolute;
          top: 36px;
          width: 14px;
          height: 14px;
          background: var(--accent-hover);
          border-radius: 50%;
          border: 3px solid var(--bg-primary);
          z-index: 2;
        }

        .timeline-item:nth-child(odd) .timeline__dot {
          right: -7px;
        }

        .timeline-item:nth-child(even) .timeline__dot {
          left: -7px;
        }

        .timeline-card {
          background: var(--bg-card);
          border-radius: var(--radius-lg);
          padding: var(--card-padding);
          box-shadow: var(--shadow);
          border: 1px solid var(--border);
          transition: transform 0.25s, box-shadow 0.25s;
        }

        .timeline-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }

        .timeline-card__header {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          margin-bottom: var(--space-sm);
          flex-wrap: wrap;
        }

        .timeline__date {
          font-size: 0.8rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .timeline-card__role {
          font-size: var(--card-title);
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: var(--card-gap-xs);
        }

        .timeline-card__company {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: var(--space-md);
        }

        .timeline-card__highlights {
          list-style: none;
          padding: 0;
        }

        .timeline-card__highlights li {
          position: relative;
          padding-left: 16px;
          font-size: var(--card-body);
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: var(--card-gap-sm);
        }

        .timeline-card__highlights li::before {
          content: '›';
          position: absolute;
          left: 0;
          color: var(--accent-hover);
          font-weight: 700;
        }

        @media (max-width: 768px) {
          .timeline::before {
            left: 20px;
          }

          .timeline-item {
            width: 100%;
            padding: var(--space-md) 0 var(--space-md) 48px;
            margin-left: 0 !important;
          }

          .timeline-item:nth-child(odd),
          .timeline-item:nth-child(even) {
            padding: var(--space-md) 0 var(--space-md) 48px;
          }

          .timeline-item:nth-child(odd) .timeline__dot,
          .timeline-item:nth-child(even) .timeline__dot {
            left: 13px;
            right: auto;
          }
        }
      `}</style>
    </section>
  )
}
