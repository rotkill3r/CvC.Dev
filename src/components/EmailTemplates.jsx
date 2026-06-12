import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { emailTemplates } from '../data/email-templates'
import AnimatedTitle from './AnimatedTitle'

const platformColors = {
  Mailchimp: { bg: '#FFE01B', text: '#5a4e00', border: '#FFE01B' },
  ActiveCampaign: { bg: '#00B289', text: '#e8faf5', border: '#00B289' },
  Brevo: { bg: '#0B996E', text: '#e8faf3', border: '#0B996E' },
}

export default function EmailTemplates({ lang }) {
  const { ref, isVisible } = useScrollReveal()
  const isEs = lang === 'es'

  return (
    <section className="section email-templates" id="email-templates" ref={ref}>
      <AnimatedTitle>
        <h2 className="section__title">{isEs ? 'Email Templates' : 'Email Templates'}</h2>
        <p className="section__subtitle">
          {isEs
            ? 'Plantillas de email marketing profesionales (ejemplos de referencia)'
            : 'Professional email marketing templates (reference examples)'}
        </p>
      </AnimatedTitle>

      <div className="email-templates__grid">
        {emailTemplates.map((item, i) => {
          const colors = platformColors[item.platform] || { bg: '#6B7280', text: '#fff', border: '#6B7280' }
          return (
            <motion.article
              key={item.id}
              className="email-card"
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06, ease: [0.25, 0.1, 0.25, 1] }}
              style={{ '--card-accent': colors.bg }}
            >
              <span className="email-card__platform" style={{ background: colors.bg, color: colors.text }}>
                {item.platform}
              </span>
              {item.image && (
                <div className="email-card__preview">
                  <img src={item.image} alt={isEs ? item.title.es : item.title.en} loading="lazy" />
                </div>
              )}
              <h3 className="email-card__title">{isEs ? item.title.es : item.title.en}</h3>
              <p className="email-card__desc">{isEs ? item.description.es : item.description.en}</p>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="email-card__btn"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
                {isEs ? 'Ver plantilla' : 'View template'}
              </a>
            </motion.article>
          )
        })}
      </div>

      <style>{`
        .email-templates__grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: var(--space-lg);
        }

        .email-card {
          background: var(--bg-card);
          border-radius: var(--radius-lg);
          padding: 0 0 var(--card-padding);
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
          display: flex;
          flex-direction: column;
          transition: transform 0.3s, box-shadow 0.3s;
          position: relative;
          overflow: hidden;
        }

        .email-card__preview {
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background: var(--bg-secondary);
          margin-bottom: var(--space-md);
        }

        .email-card__preview img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.4s ease;
        }

        .email-card:hover .email-card__preview img {
          transform: scale(1.05);
        }

        .email-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: var(--card-accent);
        }

        .email-card:hover {
          transform: translateY(-4px) scale(1.01);
          box-shadow: var(--shadow-lg);
        }

        .email-card__platform {
          display: inline-block;
          margin-left: var(--card-padding);
          margin-top: 0;
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          padding: 3px 10px;
          border-radius: 100px;
          width: fit-content;
          margin-bottom: var(--card-gap-sm);
        }

        .email-card__title {
          font-family: var(--font-display);
          font-size: 1.15rem;
          color: var(--text-primary);
          margin-bottom: var(--card-gap-sm);
          padding: 0 var(--card-padding);
        }

        .email-card__desc {
          font-size: var(--card-body);
          color: var(--text-secondary);
          line-height: 1.6;
          flex: 1;
          margin-bottom: var(--card-gap);
          padding: 0 var(--card-padding);
        }

        .email-card__btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--accent-hover);
          padding: 8px 16px;
          border-radius: var(--radius-sm);
          background: var(--accent-light);
          transition: all 0.2s;
          text-decoration: none;
          width: fit-content;
          margin: 0 var(--card-padding);
        }

        .email-card__btn:hover {
          background: var(--accent-hover);
          color: #fff;
        }

        @media (max-width: 768px) {
          .email-templates__grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
