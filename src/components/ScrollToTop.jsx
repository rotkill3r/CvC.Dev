import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ScrollToTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          className="scroll-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Volver al inicio"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.2 }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"/></svg>
          <style>{`
            .scroll-to-top {
              position: fixed;
              bottom: var(--space-xl);
              right: var(--space-xl);
              width: 48px;
              height: 48px;
              border-radius: 50%;
              background: var(--accent-hover);
              color: #fff;
              display: flex;
              align-items: center;
              justify-content: center;
              box-shadow: 0 4px 20px rgba(91, 33, 182, 0.3);
              z-index: 50;
              border: none;
              cursor: pointer;
              transition: transform 0.2s, box-shadow 0.2s;
            }
            .scroll-to-top:hover {
              transform: translateY(-3px);
              box-shadow: 0 6px 28px rgba(91, 33, 182, 0.4);
            }
          `}</style>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
