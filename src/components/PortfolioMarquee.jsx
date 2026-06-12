import { useRef, useEffect, useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { marqueeItems } from '../data/portfolio-marquee'
import AnimatedTitle from './AnimatedTitle'

function t(es, en) {
  return { es, en }
}

const marqueeLabel = t('Galería de Portafolio', 'Portfolio Gallery')
const marqueeDesc = t('Trabajos visuales creados para Gladstone Associates Provident', 'Visual works created for Gladstone Associates Provident')

function MarqueeTrack({ items, direction, lang }) {
  const isEs = lang === 'es'
  const trackRef = useRef(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    Array.from(track.children).forEach(c => track.appendChild(c.cloneNode(true)))
  }, [])

  return (
    <div
      className={`marquee__track marquee__track--${direction}${paused ? ' marquee__track--paused' : ''}`}
      ref={trackRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {items.map(item => (
        <div key={item.id} className="marquee__card">
          <img src={item.src} alt="" loading="lazy" className="marquee__img" />
          <div className="marquee__card-overlay">
            <span className="marquee__card-category">{isEs ? item.category.es : item.category.en}</span>
            <span className="marquee__card-title">{isEs ? item.title.es : item.title.en}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function PortfolioMarquee({ lang }) {
  const isEs = lang === 'es'
  const { ref, isVisible } = useScrollReveal({ threshold: 0.15 })

  const row1 = marqueeItems.filter((_, i) => i % 2 === 0)
  const row2 = marqueeItems.filter((_, i) => i % 2 === 1)

  return (
    <section className="section portfolio-marquee" id="portfolio-marquee" ref={ref}>
      <AnimatedTitle>
        <h2 className="section__title">{isEs ? marqueeLabel.es : marqueeLabel.en}</h2>
        <p className="portfolio-marquee__subtitle">{isEs ? marqueeDesc.es : marqueeDesc.en}</p>
      </AnimatedTitle>

      <div className="marquee">
        <MarqueeTrack items={row1} direction="left" lang={lang} />
        <MarqueeTrack items={row2} direction="right" lang={lang} />
      </div>

      <style>{`
        .portfolio-marquee {
          overflow: hidden;
        }

        .portfolio-marquee__subtitle {
          text-align: left;
          color: var(--text-secondary);
          font-size: 1rem;
          margin-top: -4px;
          margin-bottom: var(--space-2xl);
        }

        .marquee {
          display: flex;
          flex-direction: column;
          gap: var(--space-2xl);
          overflow: hidden;
          mask-image: linear-gradient(to right, transparent, black 4%, black 96%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 4%, black 96%, transparent);
          user-select: none;
        }

        .marquee__track {
          display: flex;
          gap: var(--space-md);
          overflow: hidden;
          width: fit-content;
        }

        .marquee__track--left {
          animation: marquee-left 30s linear infinite;
        }

        .marquee__track--right {
          animation: marquee-right 30s linear infinite;
        }

        .marquee__track--paused {
          animation-play-state: paused;
        }

        .marquee__card {
          position: relative;
          width: 350px;
          height: 350px;
          border-radius: var(--radius-lg);
          overflow: hidden;
          flex-shrink: 0;
          background: var(--bg-card);
          transition: transform 0.4s cubic-bezier(0.25, 0.1, 0.25, 1), box-shadow 0.4s ease;
          cursor: pointer;
        }

        .marquee__img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }

        .marquee__card-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: var(--space-lg);
          background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 50%, transparent 100%);
          opacity: 0;
          transition: opacity 0.35s ease;
        }

        .marquee__card:hover .marquee__card-overlay {
          opacity: 1;
        }

        .marquee__card:hover .marquee__img {
          transform: scale(1.08);
        }

        .marquee__card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(0,0,0,0.25);
        }

        [data-theme="dark"] .marquee__card:hover {
          box-shadow: 0 12px 40px rgba(0,0,0,0.45);
        }

        .marquee__card-category {
          font-size: 0.7rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--accent);
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          padding: 2px 10px;
          border-radius: 100px;
          width: fit-content;
          margin-bottom: 6px;
        }

        .marquee__card-title {
          font-size: 1rem;
          font-weight: 600;
          color: #fff;
          text-shadow: 0 1px 4px rgba(0,0,0,0.3);
          line-height: 1.3;
        }

        @keyframes marquee-left {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        @keyframes marquee-right {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }

        @media (max-width: 768px) {
          .marquee__card {
            width: 240px;
            height: 240px;
          }

          .marquee__card-overlay {
            padding: var(--space-md);
          }

          .marquee__card-title {
            font-size: 0.85rem;
          }

          .marquee__track {
            gap: var(--space-sm);
          }

          .marquee {
            gap: var(--space-lg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee__track {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  )
}
