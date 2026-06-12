import { useState, useEffect } from 'react'
import ThemeToggle from './ThemeToggle'
import LanguageToggle from './LanguageToggle'
import { locales } from '../data/locales'

export default function Header({ theme, onToggleTheme, lang, onToggleLanguage }) {
  const [activeSection, setActiveSection] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navItems = locales[lang].nav

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 }
    )

    navItems.forEach(({ href }) => {
      const el = document.querySelector(href)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [lang])

  const handleNavClick = () => setMenuOpen(false)

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`} role="banner">
      <nav className="header__nav" aria-label={lang === 'es' ? 'Navegación principal' : 'Main navigation'}>
        <a href="#hero" className="header__logo" onClick={() => setMenuOpen(false)}>
          SV
        </a>

        <button
          className={`header__hamburger ${menuOpen ? 'header__hamburger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? locales[lang].menu.close : locales[lang].menu.open}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`header__links ${menuOpen ? 'header__links--open' : ''}`}>
          {navItems.map(item => (
            <a
              key={item.href}
              href={item.href}
              className={`header__link ${activeSection === item.href.slice(1) ? 'header__link--active' : ''}`}
              onClick={() => handleNavClick(item.href)}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="header__right">
          <LanguageToggle lang={lang} onToggle={onToggleLanguage} />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </nav>

      {menuOpen && <div className="header__overlay" onClick={() => setMenuOpen(false)} aria-hidden="true" />}

      <style>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          border-bottom: 1px solid var(--border);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          background: rgba(248, 246, 243, 0.85);
        }

        [data-theme="dark"] .header {
          background: rgba(15, 15, 26, 0.85);
        }

        .header--scrolled {
          box-shadow: var(--shadow);
        }

        .header__nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: var(--max-width);
          margin: 0 auto;
          padding: 0 var(--space-lg);
          height: var(--header-height);
        }

        .header__logo {
          font-family: var(--font-display);
          font-size: 1.4rem;
          color: var(--accent-hover);
          text-decoration: none;
          font-weight: 700;
        }

        .header__right {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
        }

        .header__links {
          display: flex;
          gap: var(--space-sm);
        }

        .header__link {
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-secondary);
          padding: 8px 14px;
          border-radius: var(--radius-sm);
          transition: all 0.2s;
          text-decoration: none;
          position: relative;
        }

        .header__link:hover {
          color: var(--accent-hover);
          background: var(--accent-light);
        }

        .header__link--active {
          color: var(--accent-hover);
          background: var(--accent-light);
        }

        .header__hamburger {
          display: none;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          width: 40px;
          height: 40px;
          gap: 5px;
          background: none;
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 8px;
          cursor: pointer;
          z-index: 110;
        }

        .header__hamburger span {
          display: block;
          width: 100%;
          height: 2px;
          background: var(--text-primary);
          border-radius: 2px;
          transition: all 0.3s ease;
        }

        .header__hamburger--open span:nth-child(1) {
          transform: rotate(45deg) translate(5px, 5px);
        }

        .header__hamburger--open span:nth-child(2) {
          opacity: 0;
        }

        .header__hamburger--open span:nth-child(3) {
          transform: rotate(-45deg) translate(5px, -5px);
        }

        .header__overlay {
          display: none;
        }

        @media (max-width: 768px) {
          .header__hamburger {
            display: flex;
          }

          .header__links {
            position: fixed;
            top: 0;
            right: -100%;
            width: min(280px, 80vw);
            height: 100dvh;
            flex-direction: column;
            gap: 0;
            background: var(--bg-primary);
            padding: calc(var(--header-height) + var(--space-lg)) var(--space-lg) var(--space-lg);
            box-shadow: var(--shadow-lg);
            transition: right 0.3s ease;
            z-index: 105;
            border-left: 1px solid var(--border);
          }

          .header__links--open {
            right: 0;
          }

          .header__link {
            font-size: 1rem;
            padding: 14px 16px;
            border-radius: var(--radius-md);
          }

          .header__overlay {
            display: block;
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.3);
            z-index: 104;
          }
        }
      `}</style>
    </header>
  )
}
