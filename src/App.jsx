import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import TechStack from './components/TechStack'
import PortfolioMarquee from './components/PortfolioMarquee'
import VideoProjects from './components/VideoProjects'
import EmailTemplates from './components/EmailTemplates'
import WebTemplates from './components/WebTemplates'
import Education from './components/Education'
import Contact from './components/Contact'
import ScrollToTop from './components/ScrollToTop'
import ScrollProgress from './components/ScrollProgress'
import WelcomeToast from './components/WelcomeToast'
import { locales } from './data/locales'

export default function App({ cvData, theme, onToggleTheme, lang, onToggleLanguage }) {
  return (
    <>
      <Header theme={theme} onToggleTheme={onToggleTheme} lang={lang} onToggleLanguage={onToggleLanguage} />
      <main id="main-content">
        <Hero data={cvData.personal} cvData={cvData} lang={lang} />
        <About summary={cvData.summary} lang={lang} />
        <Experience experience={cvData.experience} lang={lang} />
        <Skills skills={cvData.skills} lang={lang} />
        <TechStack lang={lang} />
        <Projects projects={cvData.projects} lang={lang} />
        <PortfolioMarquee lang={lang} />
        <VideoProjects lang={lang} />
        <EmailTemplates lang={lang} />
        <WebTemplates lang={lang} />
        <Education education={cvData.education} lang={lang} />
        <Contact personal={cvData.personal} lang={lang} />
      </main>
      <footer className="footer">
        <p>{locales[lang].footer.replace('{year}', new Date().getFullYear())}</p>
      </footer>
      <WelcomeToast lang={lang} />
      <ScrollProgress />
      <ScrollToTop />

      <style>{`
        .footer {
          text-align: center;
          padding: var(--space-xl) var(--space-lg);
          border-top: 1px solid var(--border);
          color: var(--text-muted);
          font-size: 0.85rem;
        }
      `}</style>
    </>
  )
}
