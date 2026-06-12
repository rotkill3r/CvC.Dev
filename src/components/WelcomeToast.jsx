import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { locales } from '../data/locales'

export default function WelcomeToast({ lang }) {
  const [visible, setVisible] = useState(false)
  const txt = locales[lang].welcome

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  const dismiss = () => {
    setVisible(false)
  }

  useEffect(() => {
    if (!visible) return
    const auto = setTimeout(dismiss, 10000)
    return () => clearTimeout(auto)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="welcome-toast"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        >
          <button className="welcome-toast__close" onClick={dismiss} aria-label="Cerrar">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>

          <div className="welcome-toast__icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v1h6V5a3 3 0 0 0-3-3Z"/><path d="M19 8H5a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1Z"/><line x1="9" y1="13" x2="15" y2="13"/></svg>
          </div>

          <div className="welcome-toast__body">
            <p className="welcome-toast__title">{txt.title}</p>
            <p className="welcome-toast__text">{txt.body}</p>
            <div className="welcome-toast__actions">
              <a href="#contact" className="welcome-toast__btn" onClick={dismiss}>
                {txt.btnContact}
              </a>
              <a href="#experience" className="welcome-toast__link" onClick={dismiss}>
                {txt.btnCV}
              </a>
            </div>
          </div>

          <style>{`
            .welcome-toast {
              position: fixed;
              bottom: var(--space-xl);
              right: var(--space-xl);
              z-index: 150;
              max-width: 380px;
              width: calc(100% - var(--space-xl) * 2);
              background: var(--bg-card);
              border: 1px solid var(--border);
              border-radius: var(--radius-lg);
              box-shadow: 0 12px 48px rgba(0,0,0,0.1), 0 4px 16px rgba(0,0,0,0.06);
              padding: var(--space-lg);
              display: flex;
              gap: var(--space-md);
              align-items: flex-start;
              pointer-events: auto;
            }

            [data-theme="dark"] .welcome-toast {
              box-shadow: 0 12px 48px rgba(0,0,0,0.3);
            }

            .welcome-toast__close {
              position: absolute;
              top: var(--space-sm);
              right: var(--space-sm);
              width: 28px;
              height: 28px;
              display: flex;
              align-items: center;
              justify-content: center;
              border-radius: 50%;
              color: var(--text-muted);
              background: transparent;
              border: none;
              cursor: pointer;
              transition: all 0.2s;
            }

            .welcome-toast__close:hover {
              background: var(--accent-light);
              color: var(--accent-hover);
            }

            .welcome-toast__icon {
              flex-shrink: 0;
              width: 42px;
              height: 42px;
              border-radius: var(--radius-md);
              background: var(--accent-light);
              color: var(--accent-hover);
              display: flex;
              align-items: center;
              justify-content: center;
            }

            .welcome-toast__body {
              flex: 1;
              min-width: 0;
            }

            .welcome-toast__title {
              font-size: 0.95rem;
              font-weight: 600;
              color: var(--text-primary);
              margin-bottom: 4px;
              padding-right: 24px;
            }

            .welcome-toast__text {
              font-size: 0.85rem;
              color: var(--text-secondary);
              line-height: 1.5;
              margin-bottom: var(--space-md);
            }

            .welcome-toast__actions {
              display: flex;
              gap: var(--space-sm);
              align-items: center;
            }

            .welcome-toast__btn {
              display: inline-flex;
              align-items: center;
              gap: 6px;
              font-size: 0.8rem;
              font-weight: 600;
              color: #fff;
              background: var(--accent-hover);
              padding: 8px 16px;
              border-radius: var(--radius-sm);
              text-decoration: none;
              transition: all 0.2s;
            }

            .welcome-toast__btn:hover {
              background: #4f46e5;
              transform: translateY(-1px);
            }

            .welcome-toast__link {
              font-size: 0.8rem;
              font-weight: 500;
              color: var(--text-muted);
              text-decoration: none;
              transition: color 0.2s;
            }

            .welcome-toast__link:hover {
              color: var(--accent-hover);
            }

            @media (max-width: 480px) {
              .welcome-toast {
                bottom: var(--space-md);
                right: var(--space-md);
                width: calc(100% - var(--space-md) * 2);
                padding: var(--space-md);
              }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
