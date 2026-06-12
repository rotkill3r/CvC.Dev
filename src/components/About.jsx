import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { locales } from '../data/locales'
import AnimatedTitle from './AnimatedTitle'

export default function About({ summary, lang }) {
  const { ref, isVisible } = useScrollReveal()
  const txt = locales[lang].about

  return (
    <section ref={ref} className="section about" id="about" aria-label={txt.ariaLabel}>
      <AnimatedTitle>
        <h2 className="section__title">{txt.title}</h2>
      </AnimatedTitle>

      <motion.div
        className="about__content"
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        <p>{summary[lang]}</p>
      </motion.div>

      <style>{`
        .about__content {
          max-width: 800px;
          margin: 0 auto;
          line-height: 1.8;
          color: var(--text-secondary);
        }

        .about__content p {
          margin-bottom: var(--space-md);
        }

        @media (max-width: 768px) {
          .about__content {
            font-size: 0.95rem;
            line-height: 1.7;
          }
        }

        @media (max-width: 480px) {
          .about__content {
            font-size: 0.9rem;
            line-height: 1.6;
          }
        }
      `}</style>
    </section>
  )
}
