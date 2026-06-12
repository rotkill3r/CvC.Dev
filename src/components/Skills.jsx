import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import AnimatedTitle from './AnimatedTitle'

const proficiency = {
  'Adobe Premiere Pro': 90,
  'DaVinci Resolve': 75,
  'After Effects': 80,
  'CapCut': 85,
  'Canva Pro': 85,
  'Color Correction': 85,
  'Sound Design': 80,
  'Motion Graphics': 80,
  'B-Roll': 85,
  'Subtitles': 90,
  'SEO for YouTube': 75,
  'YouTube / Shorts': 90,
  'Instagram Reels': 85,
  'TikTok': 80,
  'Content Scheduling': 80,
  'Automation': 75,
  'Claude': 85,
  'ChatGPT': 85,
  'GitHub Copilot': 80,
  'CapCut AI': 80,
  'HubSpot': 85,
  'Salesforce': 70,
  'Zoho CRM': 75,
  'Pipedrive': 80,
  'Freshsales': 70,
  'Brevo': 65,
  'Mailchimp': 85,
  'ActiveCampaign': 80,
  'MailerLite': 70,
  'Adobe InDesign': 75,
  'Adobe Acrobat Pro': 80,
  'Figma': 70,
  'Affinity Publisher': 65,
  'Microsoft Office': 90,
  'WordPress': 80,
}

function SkillCategory({ category, items, index, lang }) {
  const { ref, isVisible } = useScrollReveal()

  return (
    <motion.div
      ref={ref}
      className="skill-category"
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <h3 className="skill-category__title">{category}</h3>
      <div className="skill-category__items">
        {items.map((item, i) => {
          const label = getItemText(item, lang)
          const level = getProficiency(item)
          return (
            <div key={i} className="skill-bar">
              <div className="skill-bar__label">
                <span>{label}</span>
                <span className="skill-bar__pct">{level}%</span>
              </div>
              <div className="skill-bar__track">
                <motion.div
                  className="skill-bar__fill"
                  initial={{ width: 0 }}
                  animate={isVisible ? { width: `${level}%` } : {}}
                  transition={{ duration: 0.8, delay: 0.2 + i * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}

import { locales } from '../data/locales'

function getItemText(item, lang) {
  return typeof item === 'string' ? item : item[lang]
}

function getProficiency(item) {
  const key = typeof item === 'string' ? item : item.en
  return proficiency[key] || 60
}

export default function Skills({ skills, lang }) {
  const { ref } = useScrollReveal()
  const txt = locales[lang].skills

  return (
    <section ref={ref} className="section skills" id="skills" aria-label={txt.ariaLabel}>
      <AnimatedTitle>
        <h2 className="section__title">{txt.title}</h2>
      </AnimatedTitle>

      <div className="skills__grid">
        {skills.map((group, i) => (
          <SkillCategory key={group.category.en} category={group.category[lang]} items={group.items} index={i} lang={lang} />
        ))}
      </div>

      <style>{`
        .skills__grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: var(--space-lg);
        }

        .skill-category {
          background: var(--bg-card);
          border-radius: var(--radius-md);
          padding: var(--card-padding);
          border: 1px solid var(--border);
        }

        .skill-category__title {
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--accent-hover);
          margin-bottom: var(--space-md);
        }

        .skill-category__items {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .skill-bar__label {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          margin-bottom: 4px;
          color: var(--text-secondary);
        }

        .skill-bar__pct {
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .skill-bar__track {
          width: 100%;
          height: 6px;
          background: var(--bg-secondary);
          border-radius: 100px;
          overflow: hidden;
        }

        .skill-bar__fill {
          height: 100%;
          background: linear-gradient(90deg, var(--accent-hover), var(--accent));
          border-radius: 100px;
        }

        @media (max-width: 768px) {
          .skills__grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 480px) {
          .skill-category {
            padding: var(--card-padding-sm);
          }
          .skill-bar__label {
            font-size: 0.8rem;
          }
          .skill-bar__track {
            height: 5px;
          }
        }
      `}</style>
    </section>
  )
}
