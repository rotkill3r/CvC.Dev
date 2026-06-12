import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { toolIcons } from '../data/tool-icons.jsx'
import AnimatedTitle from './AnimatedTitle'

const items = [
  {
    name: 'Adobe Premiere Pro',
    role: { es: 'Edición profesional', en: 'Professional editing' },
    color: '#0078D4',
  },
  {
    name: 'DaVinci Resolve',
    role: { es: 'Corrección de color', en: 'Color grading' },
    color: '#00A86B',
  },
  {
    name: 'After Effects',
    role: { es: 'Motion Graphics', en: 'Motion Graphics' },
    color: '#7c3aed',
  },
  {
    name: 'CapCut',
    role: { es: 'Edición rápida + IA', en: 'Quick edit + AI' },
    color: '#FF4757',
  },
  {
    name: 'Claude',
    role: { es: 'Asistente IA creativo', en: 'Creative AI assistant' },
    color: '#D97706',
  },
  {
    name: 'ChatGPT',
    role: { es: 'Ideación y guiones', en: 'Ideation & scripts' },
    color: '#10A37F',
  },
  {
    name: 'GitHub Copilot',
    role: { es: 'Automatización de flujos', en: 'Workflow automation' },
    color: '#6E40C9',
  },
  {
    name: 'Canva Pro',
    role: { es: 'Diseño visual', en: 'Visual design' },
    color: '#6B5B95',
  },
  {
    name: 'YouTube Studio',
    role: { es: 'Analítica y SEO', en: 'Analytics & SEO' },
    color: '#FF0000',
  },
  {
    name: 'CapCut AI',
    role: { es: 'Subtítulos y reframe IA', en: 'AI subtitles & reframe' },
    color: '#FF6B6B',
  },
  {
    name: 'HubSpot',
    role: { es: 'CRM + Email + Automatización', en: 'CRM + Email + Automation' },
    color: '#FF7A59',
  },
  {
    name: 'Mailchimp',
    role: { es: 'Email marketing & newsletters', en: 'Email marketing & newsletters' },
    color: '#FFE01B',
  },
  {
    name: 'ActiveCampaign',
    role: { es: 'Email automation + CRM', en: 'Email automation + CRM' },
    color: '#00B289',
  },
  {
    name: 'Brevo',
    role: { es: 'Transactional + marketing emails', en: 'Transactional + marketing emails' },
    color: '#0B996E',
  },
  {
    name: 'Adobe InDesign',
    role: { es: 'Diseño editorial & e-books', en: 'Editorial design & e-books' },
    color: '#FF3366',
  },
  {
    name: 'WordPress',
    role: { es: 'Gestión de contenido web', en: 'Web content management' },
    color: '#21759B',
  },
  {
    name: 'Adobe Acrobat Pro',
    role: { es: 'Edición y maquetación PDF', en: 'PDF editing & layout' },
    color: '#EC1C24',
  },
]

export default function TechStack({ lang }) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.05 })
  const isEs = lang === 'es'

  return (
    <section ref={ref} className="section techstack" id="techstack" aria-label={isEs ? 'Arsenal Tecnológico' : 'Tech Arsenal'}>
      <AnimatedTitle>
        <h2 className="section__title">{isEs ? 'Arsenal Tecnológico' : 'Tech Arsenal'}</h2>
        <p className="techstack__subtitle">
          {isEs
            ? 'Herramientas creativas y de IA que potencian cada proyecto'
            : 'Creative and AI tools powering every project'}
        </p>
      </AnimatedTitle>

      <div className="techstack__grid">
        {items.map((item, i) => (
          <motion.div
            key={item.name}
            className="techstack__card"
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: i * 0.04, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ '--card-accent': item.color }}
          >
            <div className="techstack__card-glow" aria-hidden="true" />
            <div className="techstack__card-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                {toolIcons[item.name] || <circle cx="12" cy="12" r="10" />}
              </svg>
            </div>
            <div className="techstack__card-info">
              <span className="techstack__card-name">{item.name}</span>
              <span className="techstack__card-role">{item.role[lang]}</span>
            </div>
            <div className="techstack__card-bar" aria-hidden="true">
              <motion.div
                className="techstack__card-fill"
                initial={{ width: 0 }}
                animate={isVisible ? { width: '100%' } : {}}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {isVisible && (
        <motion.div
          className="techstack__ai-badge"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456Z"/></svg>
          <span>{isEs ? 'Potenciado por IA en cada capa' : 'AI-powered across every layer'}</span>
        </motion.div>
      )}

      <style>{`
        .techstack__subtitle {
          text-align: center;
          color: var(--text-secondary);
          font-size: 1.05rem;
          margin-top: var(--space-sm);
          margin-bottom: var(--space-2xl);
        }

        .techstack__grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
          gap: var(--space-md);
          max-width: 900px;
          margin: 0 auto;
        }

        .techstack__card {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-sm);
          padding: var(--space-lg) var(--space-md);
          border-radius: var(--radius-lg);
          background: rgba(124, 58, 237, 0.04);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(124, 58, 237, 0.08);
          box-shadow: 0 8px 32px rgba(124, 58, 237, 0.06);
          overflow: hidden;
          transition: all 0.35s cubic-bezier(0.25, 0.1, 0.25, 1);
          cursor: default;
        }

        [data-theme="dark"] .techstack__card {
          background: rgba(124, 58, 237, 0.06);
          border-color: rgba(124, 58, 237, 0.12);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
        }

        .techstack__card:hover {
          transform: translateY(-6px);
          border-color: color-mix(in srgb, var(--card-accent) 30%, transparent);
          box-shadow: 0 12px 48px color-mix(in srgb, var(--card-accent) 12%, transparent);
          background: rgba(124, 58, 237, 0.08);
        }

        [data-theme="dark"] .techstack__card:hover {
          box-shadow: 0 12px 48px color-mix(in srgb, var(--card-accent) 8%, transparent);
          background: rgba(124, 58, 237, 0.1);
        }

        .techstack__card-glow {
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle at center, color-mix(in srgb, var(--card-accent) 6%, transparent) 0%, transparent 70%);
          opacity: 0;
          transition: opacity 0.4s;
          pointer-events: none;
        }

        .techstack__card:hover .techstack__card-glow {
          opacity: 1;
        }

        .techstack__card-icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-md);
          color: var(--card-accent);
          background: color-mix(in srgb, var(--card-accent) 10%, transparent);
          transition: all 0.3s;
        }

        .techstack__card:hover .techstack__card-icon {
          background: color-mix(in srgb, var(--card-accent) 18%, transparent);
          transform: scale(1.1);
        }

        .techstack__card-info {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
        }

        .techstack__card-name {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-primary);
          text-align: center;
          line-height: 1.3;
        }

        .techstack__card-role {
          font-size: 0.7rem;
          color: var(--text-muted);
          text-align: center;
          line-height: 1.2;
        }

        .techstack__card-bar {
          width: 100%;
          height: 3px;
          border-radius: 100px;
          background: color-mix(in srgb, var(--card-accent) 10%, transparent);
          overflow: hidden;
        }

        .techstack__card-fill {
          height: 100%;
          border-radius: 100px;
          background: var(--card-accent);
          opacity: 0.6;
        }

        .techstack__ai-badge {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-sm);
          margin: var(--space-2xl) auto 0;
          padding: var(--space-sm) var(--space-lg);
          border-radius: 100px;
          background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 8%, transparent), color-mix(in srgb, #D97706 8%, transparent));
          border: 1px solid color-mix(in srgb, var(--accent) 15%, transparent);
          color: var(--text-secondary);
          font-size: 0.85rem;
          font-weight: 500;
          width: fit-content;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        [data-theme="dark"] .techstack__ai-badge {
          background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 12%, transparent), color-mix(in srgb, #D97706 12%, transparent));
          border-color: color-mix(in srgb, var(--accent) 20%, transparent);
        }

        .techstack__ai-badge svg {
          color: var(--accent);
          flex-shrink: 0;
        }

        @media (max-width: 600px) {
          .techstack__grid {
            grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
            gap: var(--space-sm);
          }
        }
      `}</style>
    </section>
  )
}
