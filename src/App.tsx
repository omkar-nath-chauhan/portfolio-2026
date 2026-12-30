import React, { useEffect, useState } from 'react'
import { ArtboardSection } from './components/ArtboardSection'
import { QuickDock } from './components/QuickDock'
import { PORTFOLIO_DECK_SECTIONS } from './sections/PortfolioDeck'

function computeScale() {
  if (typeof document === 'undefined') return 1
  const width = document.documentElement.clientWidth || window.innerWidth
  return Math.min(1, width / 1440)
}

export default function App() {
  const [scale, setScale] = useState<number>(computeScale)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onResize = () => setScale(computeScale())
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0)
    }

    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    onResize()
    onScroll()
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <div className="min-h-screen w-full bg-[#18181b]">
      {/* Thin top scroll-progress hairline */}
      <div
        aria-hidden={true}
        className="fixed left-0 top-0 z-50 h-[3px] w-full bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-[#7c3aed] via-[#a78bfa] to-[#67e8f9] transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      <main className="mx-auto w-full pb-20">
        {PORTFOLIO_DECK_SECTIONS.map(({ key, id, height, Component, overlay }) => (
          <ArtboardSection key={key} id={id} height={height} scale={scale} overlay={overlay}>
            <Component />
          </ArtboardSection>
        ))}
      </main>

      <QuickDock />
    </div>
  )
}
