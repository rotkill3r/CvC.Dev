export default function LanguageToggle({ lang, onToggle }) {
  return (
    <button
      className="lang-toggle"
      onClick={onToggle}
      aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a español'}
      title={lang === 'es' ? 'English' : 'Español'}
    >
      <span className="lang-toggle__text">{lang === 'es' ? 'EN' : 'ES'}</span>
      <style>{`
        .lang-toggle {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          background: transparent;
          cursor: pointer;
          transition: all 0.2s;
          font-family: var(--font-body);
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-secondary);
          letter-spacing: 0.04em;
        }
        .lang-toggle:hover {
          color: var(--accent-hover);
          border-color: var(--accent-hover);
          background: var(--accent-light);
        }
        .lang-toggle__text {
          pointer-events: none;
        }
      `}</style>
    </button>
  )
}
