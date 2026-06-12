import { useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import InterestModal from './InterestModal'
import DownloadCV from './DownloadCV'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
}

import { locales } from '../data/locales'

export default function Hero({ data, cvData, lang }) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 })
  const [showInterestModal, setShowInterestModal] = useState(false)
  const txt = locales[lang].hero

  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 600], [0, 60])

  return (
    <section
      ref={ref}
      id="hero"
      className="hero"
      aria-label={txt.ariaLabel}
    >
      <motion.div className="hero__bg" style={{ y: bgY }} aria-hidden="true">
        <div className="hero__shape hero__shape--1" />
        <div className="hero__shape hero__shape--2" />
        <div className="hero__shape hero__shape--3" />
      </motion.div>

      <motion.div
        className="hero__content"
        variants={containerVariants}
        initial="hidden"
        animate={isVisible ? 'visible' : 'hidden'}
      >
        {data.lastUpdated && (
          <motion.div className="hero__tag" variants={itemVariants}>
            <span className="tag tag--outline">{locales[lang].updated.replace('{date}', data.lastUpdated[lang])}</span>
          </motion.div>
        )}

        <motion.h1 className="hero__name" variants={itemVariants}>
          {data.name}
        </motion.h1>

        <motion.p className="hero__role" variants={itemVariants}>
          {data.role[lang]}
        </motion.p>

        <motion.p className="hero__location" variants={itemVariants}>
          {data.location[lang]}
        </motion.p>

        <motion.div className="hero__actions" variants={itemVariants}>
          <a href="#experience" className="btn btn--primary">
            {txt.btnExperience}
          </a>
          <button onClick={() => setShowInterestModal(true)} className="btn btn--outline">
            {locales[lang].interest.btn}
          </button>
        </motion.div>

        <motion.div variants={itemVariants}>
          <DownloadCV cvData={cvData} lang={lang} />
        </motion.div>

        <motion.div className="hero__links" variants={itemVariants}>
          <a
            href={data.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hero__link"
            aria-label="GitHub"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
            <span>GitHub</span>
          </a>
          <a
            href={data.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hero__link"
            aria-label="LinkedIn"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            <span>LinkedIn</span>
          </a>
          <a href={`mailto:${data.email}`} className="hero__link" aria-label="Enviar correo">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            <span>Email</span>
          </a>
        </motion.div>
      </motion.div>

      <InterestModal
        isOpen={showInterestModal}
        onClose={() => setShowInterestModal(false)}
        lang={lang}
        data={data}
      />

      <style>{`
        .hero {
          min-height: 100dvh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          padding: var(--space-lg);
          overflow: hidden;
          background: linear-gradient(135deg, var(--hero-gradient-1), var(--hero-gradient-2));
        }

        .hero__bg {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .hero__shape {
          position: absolute;
          border-radius: 50%;
          opacity: 0.15;
        }

        .hero__shape--1 {
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, var(--accent) 0%, transparent 70%);
          top: -200px;
          right: -200px;
          animation: float 20s ease-in-out infinite;
        }

        .hero__shape--2 {
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, var(--accent) 0%, transparent 70%);
          bottom: -150px;
          left: -150px;
          animation: float 25s ease-in-out infinite reverse;
        }

        .hero__shape--3 {
          width: 200px;
          height: 200px;
          border: 2px solid var(--accent);
          top: 30%;
          left: 10%;
          animation: float 15s ease-in-out infinite;
          border-radius: 0;
          transform: rotate(45deg);
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(30px, -30px) rotate(5deg); }
          66% { transform: translate(-20px, 20px) rotate(-3deg); }
        }

        .hero__content {
          position: relative;
          z-index: 1;
          text-align: center;
          max-width: 720px;
        }

        .hero__tag {
          display: flex;
          gap: var(--space-sm);
          justify-content: center;
          flex-wrap: wrap;
          margin-bottom: var(--space-lg);
        }

        .tag--outline {
          background: transparent;
          border: 1px solid var(--border);
          color: var(--text-muted);
        }

        .hero__name {
          font-family: var(--font-display);
          font-size: clamp(2.5rem, 7vw, 4.5rem);
          line-height: 1.1;
          margin-bottom: var(--space-md);
          color: var(--text-primary);
        }

        .hero__role {
          font-size: clamp(1.1rem, 2.5vw, 1.5rem);
          color: var(--accent-hover);
          font-weight: 500;
          margin-bottom: var(--space-sm);
        }

        .hero__location {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-bottom: var(--space-xl);
        }

        .hero__actions {
          display: flex;
          gap: var(--space-md);
          justify-content: center;
          margin-bottom: var(--space-2xl);
          flex-wrap: wrap;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 32px;
          border-radius: var(--radius-md);
          font-weight: 600;
          font-size: 0.95rem;
          transition: background-color 0.25s ease, color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
          text-decoration: none;
        }

        .btn--primary {
          background: var(--accent-hover);
          color: #fff;
        }

        .btn--primary:hover {
          background: var(--accent-hover);
          color: #fff;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(91, 33, 182, 0.3);
        }

        .btn--outline {
          border: 2px solid var(--accent-hover);
          color: var(--accent-hover);
          background: transparent;
        }

        .btn--outline:hover {
          background: var(--accent-hover);
          color: #fff;
          transform: translateY(-2px);
        }

        .hero__links {
          display: flex;
          gap: var(--space-lg);
          justify-content: center;
        }

        .hero__link {
          display: flex;
          align-items: center;
          gap: 6px;
          color: var(--text-secondary);
          font-size: 0.9rem;
          transition: color 0.2s, transform 0.2s;
          padding: 8px;
          border-radius: var(--radius-sm);
        }

        .hero__link:hover {
          color: var(--accent-hover);
          transform: translateY(-2px);
        }

        @media (max-width: 768px) {
          .hero__shape--1 {
            width: 400px;
            height: 400px;
            top: -100px;
            right: -100px;
          }
          .hero__shape--2 {
            width: 300px;
            height: 300px;
            bottom: -100px;
            left: -100px;
          }
          .hero__shape--3 {
            width: 140px;
            height: 140px;
            top: 20%;
            left: 5%;
          }
        }

        @media (max-width: 480px) {
          .hero {
            padding: var(--space-lg) var(--space-md);
          }
          .hero__shape--1 {
            width: 250px;
            height: 250px;
            top: -50px;
            right: -80px;
          }
          .hero__shape--2 {
            width: 200px;
            height: 200px;
            bottom: -60px;
            left: -60px;
          }
          .hero__shape--3 {
            width: 100px;
            height: 100px;
            top: 15%;
            left: 5%;
          }
          .hero__actions {
            flex-direction: column;
            align-items: center;
          }
          .btn {
            width: 100%;
            justify-content: center;
          }
          .hero__links {
            gap: var(--space-md);
            flex-wrap: wrap;
          }
          .hero__tag .tag {
            font-size: 0.75rem;
            padding: 3px 10px;
          }
        }
      `}</style>
    </section>
  )
}
