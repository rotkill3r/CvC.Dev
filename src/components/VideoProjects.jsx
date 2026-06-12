import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import ProjectBadge from './ProjectBadge'
import { videoProjects } from '../data/video-projects'
import AnimatedTitle from './AnimatedTitle'

function t(es, en) {
  return { es, en }
}

const sectionLabel = t('Video Portafolio', 'Video Portfolio')
const sectionSub = t('Producciones audiovisuales para marcas', 'Audiovisual productions for brands')

function VideoCard({ item, index, lang }) {
  const isEs = lang === 'es'
  const { ref, isVisible } = useScrollReveal()

  return (
    <motion.article
      ref={ref}
      className="video-card"
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <a
        href={`https://youtube.com/watch?v=${item.videoId}`}
        target="_blank"
        rel="noopener noreferrer"
        className="video-card__thumb"
        aria-label={`${item.client} — ${isEs ? item.title.es : item.title.en}`}
      >
        <img
          src={`https://img.youtube.com/vi/${item.videoId}/hqdefault.jpg`}
          alt=""
          loading="lazy"
          className="video-card__thumb-img"
        />
        <div className="video-card__play" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="8,5 19,12 8,19"/></svg>
        </div>
      </a>

      <div className="video-card__body">
        <span className="video-card__client">{item.client}</span>
        <div className="video-card__title-row">
          <h3 className="video-card__title">{isEs ? item.title.es : item.title.en}</h3>
          <span className="video-card__meta">{item.duration}</span>
        </div>
        <div className="video-card__tech">
          {item.tech.map(t => <ProjectBadge key={t} label={t} />)}
        </div>
        <p className="video-card__desc">{isEs ? item.description.es : item.description.en}</p>
        <a
          href={`https://youtube.com/watch?v=${item.videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="video-card__btn"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="8,5 19,12 8,19"/></svg>
          {isEs ? 'Ver proyecto' : 'View project'}
        </a>
      </div>
    </motion.article>
  )
}

export default function VideoProjects({ lang }) {
  const isEs = lang === 'es'
  const { ref } = useScrollReveal()

  return (
    <section className="section video-projects" id="video-projects" ref={ref}>
      <AnimatedTitle>
        <h2 className="section__title">{isEs ? sectionLabel.es : sectionLabel.en}</h2>
        <p className="video-projects__subtitle">{isEs ? sectionSub.es : sectionSub.en}</p>
      </AnimatedTitle>

      <div className="video-projects__grid">
        {videoProjects.map((item, i) => (
          <VideoCard key={item.id} item={item} index={i} lang={lang} />
        ))}
      </div>

      <style>{`
        .video-projects__subtitle {
          text-align: left;
          color: var(--text-secondary);
          font-size: 1rem;
          margin-top: -4px;
          margin-bottom: var(--space-2xl);
        }

        .video-projects__grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
          gap: var(--space-lg);
        }

        .video-card {
          background: var(--bg-card);
          border-radius: var(--radius-lg);
          overflow: hidden;
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
          transition: transform 0.3s, box-shadow 0.3s;
          display: flex;
          flex-direction: column;
        }

        .video-card:hover {
          transform: translateY(-4px) scale(1.01);
          box-shadow: var(--shadow-lg);
        }

        .video-card__thumb {
          position: relative;
          display: block;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          cursor: pointer;
          background: var(--bg-secondary);
        }

        .video-card__thumb-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.4s ease;
        }

        .video-card__thumb:hover .video-card__thumb-img {
          transform: scale(1.06);
        }

        .video-card__play {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgba(0,0,0,0.6);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.25s ease;
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
        }

        .video-card__thumb:hover .video-card__play {
          background: rgba(255,0,0,0.85);
          transform: translate(-50%, -50%) scale(1.1);
        }

        .video-card__body {
          padding: var(--card-padding);
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .video-card__client {
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          color: var(--accent-hover);
          margin-bottom: 4px;
        }

        .video-card__title-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: var(--space-sm);
        }

        .video-card__title {
          font-family: var(--font-display);
          font-size: var(--card-title);
          color: var(--text-primary);
        }

        .video-card__meta {
          font-size: 0.8rem;
          color: var(--text-muted);
          font-weight: 500;
          white-space: nowrap;
        }

        .video-card__tech {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: var(--space-sm);
        }

        .video-card__desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.6;
          flex: 1;
          margin-bottom: var(--space-md);
        }

        .video-card__btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          font-weight: 600;
          color: #fff;
          background: var(--accent-hover);
          padding: 10px 20px;
          border-radius: var(--radius-sm);
          transition: all 0.2s;
          text-decoration: none;
          width: fit-content;
        }

        .video-card__btn:hover {
          background: #4f46e5;
          transform: translateY(-1px);
        }

        @media (max-width: 768px) {
          .video-projects__grid {
            grid-template-columns: 1fr;
          }

          .video-card__body {
            padding: var(--card-padding-sm);
          }
        }
      `}</style>
    </section>
  )
}
