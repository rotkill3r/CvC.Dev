import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { useTheme } from './hooks/useTheme'
import { useLanguage } from './hooks/useLanguage'
import { cvData } from './data/cv-data'
import App from './App'
import './styles/global.css'

function Root() {
  const { theme, toggle: toggleTheme } = useTheme()
  const { lang, toggle: toggleLanguage } = useLanguage()
  return <App cvData={cvData} theme={theme} onToggleTheme={toggleTheme} lang={lang} onToggleLanguage={toggleLanguage} />
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>
)
