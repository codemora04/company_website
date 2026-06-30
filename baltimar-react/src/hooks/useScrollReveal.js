import { useEffect } from 'react'

/*
  Replaces the manual IntersectionObserver setup that was duplicated
  across main.js, applications-page.js, and application.js.

  Call this once at the top of any page component.  It re-runs on every
  render so newly-mounted .reveal elements (e.g. dynamically rendered
  product cards) are picked up automatically.
*/
export default function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    const elements = document.querySelectorAll('.reveal:not(.visible)')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  })
}
