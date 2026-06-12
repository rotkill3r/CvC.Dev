import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { locales } from '../data/locales'
import ContactForm from './ContactForm'
import profileImg from '../assets/profile-photo.jpeg'
import AnimatedTitle from './AnimatedTitle'

export default function Contact({ personal, lang }) {
  const { ref, isVisible } = useScrollReveal()
  const txt = locales[lang].contact

  return (
    <section ref={ref} className="section contact" id="contact" aria-label={txt.ariaLabel}>
      <AnimatedTitle>
        <h2 className="section__title">{txt.title}</h2>
      </AnimatedTitle>

      <motion.div
        className="contact__card"
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <div className="contact__hero">
          <img
            src={profileImg}
            alt="Sebastian Velasquez"
            className="contact__photo"
          />
          <h3 className="contact__name">{personal.name}</h3>
          <p className="contact__role">{personal.role[lang]}</p>
        </div>

        <div className="contact__info">
          <a href={`mailto:${personal.email}`} className="contact__link" aria-label={locales[lang].emailLabel.replace('{email}', personal.email)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            <span>{personal.email}</span>
          </a>
          <a href={`tel:${personal.phone}`} className="contact__link" aria-label={locales[lang].phoneLabel.replace('{phone}', personal.phone)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            <span>{personal.phone}</span>
          </a>
          <a href={`https://${personal.linkedin.replace('https://','')}`} target="_blank" rel="noopener noreferrer" className="contact__link" aria-label="LinkedIn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            <span>LinkedIn</span>
          </a>
          <a href={personal.github} target="_blank" rel="noopener noreferrer" className="contact__link" aria-label="GitHub">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
            <span>GitHub</span>
          </a>
        </div>

        <div className="contact__form-wrap">
          <ContactForm lang={lang} phone={personal.phone} />
        </div>
      </motion.div>

      <style>{`
        .contact__card {
          max-width: 480px;
          margin: 0 auto;
          background: var(--bg-card);
          border-radius: var(--radius-lg);
          border: 1px solid var(--border);
          overflow: hidden;
          box-shadow: var(--shadow);
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .contact__card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }

        .contact__hero {
          background: linear-gradient(135deg, var(--accent), var(--accent-hover));
          padding: var(--space-xl) var(--space-xl) var(--space-lg);
          text-align: center;
        }

        .contact__photo {
          width: 90px;
          height: 90px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid rgba(255,255,255,0.3);
          margin-bottom: var(--space-md);
          display: inline-block;
        }

        .contact__name {
          font-family: var(--font-display);
          font-size: 1.3rem;
          color: #fff;
          margin: 0 0 4px;
        }

        .contact__role {
          font-size: 0.85rem;
          color: rgba(255,255,255,0.7);
          margin: 0;
        }

        .contact__info {
          padding: var(--space-lg) var(--space-xl) var(--space-sm);
          display: flex;
          flex-direction: column;
          gap: var(--space-xs);
        }

        .contact__link {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          color: var(--text-secondary);
          font-size: 0.9rem;
          padding: 10px 12px;
          border-radius: var(--radius-sm);
          transition: background 0.2s, color 0.2s;
          word-break: break-all;
        }

        .contact__link:hover {
          background: var(--accent-light);
          color: var(--accent-hover);
        }

        .contact__link svg {
          flex-shrink: 0;
        }

        .contact__form-wrap {
          padding: 0 var(--space-xl) var(--space-xl);
        }

        @media (max-width: 480px) {
          .contact__hero { padding: var(--space-lg) var(--space-lg) var(--space-md); }
          .contact__info { padding: var(--space-md) var(--space-lg) var(--space-xs); }
          .contact__form-wrap { padding: 0 var(--space-lg) var(--space-lg); }
          .contact__photo { width: 76px; height: 76px; }
        }
      `}</style>
    </section>
  )
}
