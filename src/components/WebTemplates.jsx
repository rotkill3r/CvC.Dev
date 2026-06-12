import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { webTemplates } from '../data/web-templates'
import AnimatedTitle from './AnimatedTitle'

export default function WebTemplates({ lang }) {
  const { ref, isVisible } = useScrollReveal()
  const isEs = lang === 'es'

  return (
    <section className="section web-templates" id="web-templates" ref={ref}>
      <AnimatedTitle>
        <h2 className="section__title">{isEs ? 'Desarrollo Web' : 'Web Development'}</h2>
        <p className="section__subtitle">
          {isEs
            ? 'Plantillas web profesionales modernas y responsivas (ejemplos de referencia)'
            : 'Professional modern responsive web templates (reference examples)'}
        </p>
      </AnimatedTitle>

      <div className="web-templates__grid">
        {webTemplates.map((item, i) => (
          <motion.article
            key={item.id}
            className="web-card"
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: i * 0.06, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="web-card__preview"
            >
              {item.image ? (
                <img src={item.image} alt={isEs ? item.title.es : item.title.en} loading="lazy" className="web-card__preview-img" />
              ) : (
                <div className="web-card__preview-content" style={{ background: item.gradient }}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                </div>
              )}
              <div className="web-card__preview-overlay">
                <span className="web-card__preview-label">
                  {isEs ? 'Ver demo' : 'View demo'}
                </span>
              </div>
            </a>
            <div className="web-card__body">
              <h3 className="web-card__title">{isEs ? item.title.es : item.title.en}</h3>
              <div className="web-card__stack">
                {item.stack.map(tag => (
                  <span key={tag} className="web-card__tag">{tag}</span>
                ))}
              </div>
              <p className="web-card__desc">{isEs ? item.description.es : item.description.en}</p>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="web-card__btn"
                style={{ '--btn-accent': item.color }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
                {isEs ? 'Ver demo' : 'View demo'}
              </a>
            </div>
          </motion.article>
        ))}
      </div>

      <style>{`
        .web-templates__grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
          gap: var(--space-lg);
        }

        .web-card {
          background: var(--bg-card);
          border-radius: var(--radius-lg);
          overflow: hidden;
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
          display: flex;
          flex-direction: column;
          transition: transform 0.3s, box-shadow 0.3s;
        }

        .web-card:hover {
          transform: translateY(-4px) scale(1.01);
          box-shadow: var(--shadow-lg);
        }

        .web-card__preview {
          position: relative;
          display: block;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          cursor: pointer;
        }

        .web-card__preview-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.4s ease;
        }

        .web-card:hover .web-card__preview-img {
          transform: scale(1.05);
        }

        .web-card__preview-content {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0.6;
        }

        .web-card__preview-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
          backdrop-filter: blur(2px);
          -webkit-backdrop-filter: blur(2px);
        }

        .web-card__preview:hover .web-card__preview-overlay {
          opacity: 1;
        }

        .web-card__preview-label {
          font-size: 0.85rem;
          font-weight: 600;
          color: #fff;
          padding: 8px 20px;
          border-radius: 100px;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        .web-card__body {
          padding: var(--card-padding);
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .web-card__title {
          font-family: var(--font-display);
          font-size: var(--card-title);
          color: var(--text-primary);
          margin-bottom: var(--card-gap-sm);
        }

        .web-card__stack {
          display: flex;
          flex-wrap: wrap;
          gap: 4px;
          margin-bottom: var(--space-sm);
        }

        .web-card__tag {
          font-size: 0.68rem;
          font-weight: 600;
          padding: 2px 8px;
          border-radius: 100px;
          background: var(--accent-light);
          color: var(--accent-hover);
        }

        .web-card__desc {
          font-size: var(--card-body);
          color: var(--text-secondary);
          line-height: 1.6;
          flex: 1;
          margin-bottom: var(--card-gap);
        }

        .web-card__btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--btn-accent);
          padding: 8px 16px;
          border-radius: var(--radius-sm);
          background: color-mix(in srgb, var(--btn-accent) 10%, transparent);
          transition: all 0.2s;
          text-decoration: none;
          width: fit-content;
        }

        .web-card__btn:hover {
          background: var(--btn-accent);
          color: #fff;
        }

        @media (max-width: 768px) {
          .web-templates__grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
