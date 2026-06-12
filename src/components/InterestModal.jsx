import { motion, AnimatePresence } from 'framer-motion'
import ContactForm from './ContactForm'
import profileImg from '../assets/profile-photo.jpeg'
import { locales } from '../data/locales'

export default function InterestModal({ isOpen, onClose, lang, data }) {
  const txt = {
    es: { close: 'Cerrar' },
    en: { close: 'Close' },
  }
  const t = txt[lang] || txt.en

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-card"
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 30 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={e => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button className="modal-close" onClick={onClose} aria-label={t.close}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="modal-hero">
              <img src={profileImg} alt={data.name} className="modal-photo" />
              <h3 className="modal-name">{data.name}</h3>
              <p className="modal-role">{data.role[lang]}</p>
            </div>

            <div className="modal-body">
              <div className="modal-info">
                <a href={`mailto:${data.email}`} className="modal-link">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  {data.email}
                </a>
                <a href={`tel:${data.phone}`} className="modal-link">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  {data.phone}
                </a>
              </div>

              <div className="modal-form">
                <ContactForm lang={lang} phone={data.phone} autoFocus key={String(isOpen)} />
              </div>
            </div>
          </motion.div>

          <style>{`
            .modal-backdrop {
              position: fixed; inset: 0; z-index: 200;
              display: flex; align-items: center; justify-content: center;
              background: rgba(0,0,0,0.5);
              backdrop-filter: blur(6px);
              -webkit-backdrop-filter: blur(6px);
              padding: var(--space-md);
            }
            .modal-card {
              position: relative;
              background: var(--bg-card);
              border-radius: var(--radius-lg);
              width: 100%; max-width: 440px;
              overflow: hidden;
              box-shadow: 0 24px 80px rgba(0,0,0,0.25);
            }
            .modal-close {
              position: absolute; top: var(--space-md); right: var(--space-md);
              z-index: 1;
              width: 36px; height: 36px;
              display: flex; align-items: center; justify-content: center;
              border-radius: 50%;
              color: rgba(255,255,255,0.7);
              background: rgba(255,255,255,0.1);
              border: none; cursor: pointer;
              transition: all 0.2s;
            }
            .modal-close:hover {
              background: rgba(255,255,255,0.2);
              color: #fff;
            }
            .modal-hero {
              background: linear-gradient(135deg, var(--accent), var(--accent-hover));
              padding: var(--space-xl) var(--space-xl) var(--space-lg);
              text-align: center;
            }
            .modal-photo {
              width: 72px;
              height: 72px;
              border-radius: 50%;
              object-fit: cover;
              border: 3px solid rgba(255,255,255,0.3);
              margin-bottom: var(--space-sm);
              display: inline-block;
            }
            .modal-name {
              font-family: var(--font-display);
              font-size: 1.15rem;
              color: #fff;
              margin: 0 0 2px;
            }
            .modal-role {
              font-size: 0.8rem;
              color: rgba(255,255,255,0.7);
              margin: 0;
            }
            .modal-body {
              padding: 0;
            }
            .modal-info {
              padding: var(--space-md) var(--space-xl) var(--space-xs);
              display: flex;
              flex-direction: column;
              gap: 2px;
            }
            .modal-link {
              display: flex;
              align-items: center;
              gap: var(--space-sm);
              color: var(--text-secondary);
              font-size: 0.85rem;
              padding: 8px 10px;
              border-radius: var(--radius-sm);
              transition: background 0.2s, color 0.2s;
              word-break: break-all;
            }
            .modal-link:hover {
              background: var(--accent-light);
              color: var(--accent-hover);
            }
            .modal-link svg {
              flex-shrink: 0;
            }
            .modal-form {
              padding: 0 var(--space-xl) var(--space-xl);
            }
            @media (max-width: 480px) {
              .modal-hero { padding: var(--space-lg) var(--space-lg) var(--space-md); }
              .modal-info { padding: var(--space-md) var(--space-lg) var(--space-xs); }
              .modal-form { padding: 0 var(--space-lg) var(--space-lg); }
              .modal-photo { width: 64px; height: 64px; }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
