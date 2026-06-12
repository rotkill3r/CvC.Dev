import { useEffect, useRef, useState } from 'react'

export function useScrollReveal(options = {}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (options.triggerOnce !== false) {
            observer.unobserve(el)
          }
        } else if (options.triggerOnce === false) {
          setIsVisible(false)
        }
      },
      { rootMargin: '0px 0px 60px 0px', threshold: options.threshold || 0.1, ...options }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [options.threshold, options.triggerOnce])

  return { ref, isVisible }
}
