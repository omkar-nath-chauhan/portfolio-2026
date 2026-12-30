import React, { useEffect, useState } from 'react'
import {
  ArrowUp,
  ChevronDown,
  Mail,
  Navigation,
} from 'lucide-react'
import { InstagramIcon, LinkedinIcon, WhatsAppIcon } from './SocialIcons'
import { NAV_SECTIONS, PORTFOLIO_LINKS } from '../data/portfolioLinks'

export function QuickDock() {
  const [navOpen, setNavOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('hero')
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 500)
      const scrollMid = window.scrollY + window.innerHeight * 0.35
      for (let i = NAV_SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_SECTIONS[i].id)
        if (el && el.offsetTop <= scrollMid) {
          setActiveId(NAV_SECTIONS[i].id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToSection = (id: string) => {
    setNavOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const activeLabel =
    NAV_SECTIONS.find((s) => s.id === activeId)?.label ?? 'Hero'

  return (
    <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 px-3 max-w-full">
      {navOpen && (
        <div
          role="menu"
          aria-label="Portfolio sections"
          className="mb-2 mx-auto w-[310px] sm:w-[360px] rounded-2xl border border-[#7c3aed]/50 bg-[#18181b]/95 p-2 shadow-[0_18px_45px_rgba(0,0,0,0.65)] backdrop-blur-md"
        >
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_SECTIONS.map((sec) => {
              const isActive = sec.id === activeId
              return (
                <button
                  key={sec.id}
                  type="button"
                  role="menuitem"
                  onClick={() => scrollToSection(sec.id)}
                  className={`dock-btn flex items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold cursor-pointer ${
                    isActive
                      ? 'bg-[#7c3aed] text-white shadow-[0_0_16px_rgba(124,58,237,0.45)]'
                      : 'bg-white/5 text-zinc-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="truncate">{sec.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#67e8f9]" />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}

      <nav
        aria-label="Quick contact and navigation"
        className="flex items-center gap-1.5 sm:gap-2 rounded-full border border-white/15 bg-[#18181b]/92 px-2.5 py-2 shadow-[0_14px_38px_rgba(0,0,0,0.55),0_0_0_1px_rgba(124,58,237,0.28)] backdrop-blur-md"
      >
        <button
          type="button"
          onClick={() => setNavOpen((v) => !v)}
          aria-expanded={navOpen}
          className="dock-btn flex items-center gap-1.5 rounded-full bg-[#7c3aed]/25 border border-[#7c3aed]/50 px-3 py-2 text-xs font-bold text-white hover:bg-[#7c3aed]/40 cursor-pointer"
          title="Jump to section"
        >
          <Navigation className="h-3.5 w-3.5 text-[#67e8f9]" />
          <span className="max-w-[84px] truncate font-['Goldman'] tracking-wide">
            {activeLabel}
          </span>
          <ChevronDown
            className={`h-3.5 w-3.5 text-zinc-300 transition-transform duration-150 ${
              navOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        <div className="h-5 w-px bg-white/15" aria-hidden={true} />

        <a
          href={PORTFOLIO_LINKS.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="dock-btn flex items-center gap-1.5 rounded-full bg-[#16a34a] px-3 py-2 text-xs font-bold text-white shadow-[0_4px_14px_rgba(22,163,74,0.35)] hover:bg-[#15803d]"
          aria-label="Chat on WhatsApp"
          title={`WhatsApp ${PORTFOLIO_LINKS.whatsappDisplay}`}
        >
          <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>

        <a
          href={PORTFOLIO_LINKS.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="dock-btn flex h-9 w-9 items-center justify-center rounded-full bg-white/8 text-white hover:bg-[#e1306c] hover:text-white"
          aria-label="Instagram @om_design_00"
          title={`Instagram @${PORTFOLIO_LINKS.instagramHandle}`}
        >
          <InstagramIcon className="h-4 w-4" />
        </a>

        <a
          href={PORTFOLIO_LINKS.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="dock-btn flex h-9 w-9 items-center justify-center rounded-full bg-white/8 text-white hover:bg-[#0a66c2] hover:text-white"
          aria-label="LinkedIn profile"
          title="LinkedIn — Omkar Nath Chauhan"
        >
          <LinkedinIcon className="h-4 w-4" />
        </a>

        <a
          href={PORTFOLIO_LINKS.emailUrl}
          className="dock-btn flex h-9 w-9 items-center justify-center rounded-full bg-white/8 text-white hover:bg-[#7c3aed] hover:text-white"
          aria-label="Send email"
          title={`Email ${PORTFOLIO_LINKS.email}`}
        >
          <Mail className="h-4 w-4" />
        </a>

        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="dock-btn flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-[#67e8f9] hover:bg-white/20 cursor-pointer"
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}
      </nav>
    </div>
  )
}
