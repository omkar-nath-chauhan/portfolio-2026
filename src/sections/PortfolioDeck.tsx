import React, { useState } from 'react'
import { Check, Copy, ExternalLink, Mail, ArrowUp } from 'lucide-react'
import { InstagramIcon, LinkedinIcon, WhatsAppIcon } from '../components/SocialIcons'
import { PORTFOLIO_LINKS } from '../data/portfolioLinks'

// Intro & Portfolio Core
import Node_15_133 from './raw/Node_15_133'
import Node_6_199 from './raw/Node_6_199'
import Node_6_363 from './raw/Node_6_363'
import Node_6_587 from './raw/Node_6_587'
import Section05Contents from './Section05Contents'

// Project 01 — FOODIE
import Node_8_106 from './raw/Node_8_106'
import Node_81_158 from './raw/Node_81_158'
import Node_81_307 from './raw/Node_81_307'
import Node_81_569 from './raw/Node_81_569'
import Node_81_657 from './raw/Node_81_657'
import Node_81_714 from './raw/Node_81_714'
import Node_81_786 from './raw/Node_81_786'
import Node_81_878 from './raw/Node_81_878'
import Node_81_982 from './raw/Node_81_982'
import Node_81_1056 from './raw/Node_81_1056'
import Node_81_1487 from './raw/Node_81_1487'
import Node_81_1576 from './raw/Node_81_1576'
import Node_81_1720 from './raw/Node_81_1720'

// Project 02 — TRAVELNEST
import Node_158_2037 from './raw/Node_158_2037'
import Node_151_328 from './raw/Node_151_328'
import Node_151_515 from './raw/Node_151_515'
import Node_151_614 from './raw/Node_151_614'
import Node_151_730 from './raw/Node_151_730'
import Node_151_827 from './raw/Node_151_827'
import Node_151_932 from './raw/Node_151_932'
import Node_152_627 from './raw/Node_152_627'
import Node_152_783 from './raw/Node_152_783'
import Node_152_931 from './raw/Node_152_931'
import Node_152_1319 from './raw/Node_152_1319'
import Section30TravelnestScreens from './Section30TravelnestScreens'
import Node_152_2762 from './raw/Node_152_2762'

// Project 03 — CINESTREAM
import Node_186_3453 from './raw/Node_186_3453'
import Node_230_3453 from './raw/Node_230_3453'
import Node_230_3545 from './raw/Node_230_3545'
import Node_230_3647 from './raw/Node_230_3647'
import Node_230_3750 from './raw/Node_230_3750'
import Node_230_3839 from './raw/Node_230_3839'
import Node_230_3943 from './raw/Node_230_3943'
import Node_231_3453 from './raw/Node_231_3453'
import Node_231_3601 from './raw/Node_231_3601'
import Node_231_3816 from './raw/Node_231_3816'
import Node_232_3473 from './raw/Node_232_3473'
import Node_232_3667 from './raw/Node_232_3667'
import Node_232_3749 from './raw/Node_232_3749'
import Node_232_3831 from './raw/Node_232_3831'
import Node_232_3912 from './raw/Node_232_3912'

// Project 04 — LEARNOVA
import Node_263_3481 from './raw/Node_263_3481'
import Node_305_3481 from './raw/Node_305_3481'
import Node_305_3618 from './raw/Node_305_3618'
import Node_305_3738 from './raw/Node_305_3738'
import Node_305_3866 from './raw/Node_305_3866'
import Node_305_3980 from './raw/Node_305_3980'
import Node_305_4090 from './raw/Node_305_4090'
import Node_305_4215 from './raw/Node_305_4215'
import Node_305_4364 from './raw/Node_305_4364'
import Node_305_4496 from './raw/Node_305_4496'
import Node_305_4850 from './raw/Node_305_4850'
import SectionLearnova11Screens from './SectionLearnova11Screens'
import Node_305_5549 from './raw/Node_305_5549'
import Node_305_5730 from './raw/Node_305_5730'
import Node_305_5870 from './raw/Node_305_5870'
import Node_305_5995 from './raw/Node_305_5995'
import Node_305_6166 from './raw/Node_305_6166'

// Outro
import Node_309_3655 from './raw/Node_309_3655'

function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function HeroOverlay() {
  return (
    <>
      <a
        href={PORTFOLIO_LINKS.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open Instagram @om_design_00"
        title="Open Instagram @om_design_00"
        className="interactive-hotspot absolute left-[1056px] top-[506px] flex h-[42px] w-[196px] items-center justify-end pr-3 rounded-full hover:bg-[#5b21b6]/10"
      >
        <ExternalLink className="h-3.5 w-3.5 text-[#5b21b6] opacity-75" />
      </a>
      <button
        type="button"
        onClick={() => scrollToId('about')}
        aria-label="Scroll to About Me & Contacts"
        className="interactive-hotspot absolute left-[532px] top-[762px] h-[44px] w-[370px] cursor-pointer rounded-full opacity-0 hover:opacity-100 flex items-center justify-center bg-black/25 text-xs font-['Goldman'] text-[#67e8f9]"
      >
        EXPLORE PORTFOLIO ↓
      </button>
    </>
  )
}

function AboutContactsOverlay() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_LINKS.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = PORTFOLIO_LINKS.emailUrl
    }
  }

  return (
    <div className="pointer-events-none absolute inset-0">
      {/* Email hotspot */}
      <a
        href={PORTFOLIO_LINKS.emailUrl}
        aria-label={`Email ${PORTFOLIO_LINKS.email}`}
        title={`Send email to ${PORTFOLIO_LINKS.email}`}
        className="interactive-hotspot pointer-events-auto absolute left-[638px] top-[490px] h-[46px] w-[300px] rounded-xl border border-transparent hover:border-[#8b5cf6]/60 hover:bg-white/5"
      />
      <button
        type="button"
        onClick={copyEmail}
        className="interactive-hotspot pointer-events-auto absolute left-[948px] top-[498px] flex h-[30px] items-center gap-1.5 rounded-full border border-[#8b5cf6]/50 bg-[#3b2f63]/80 px-3 text-[11px] font-semibold text-white hover:bg-[#7c3aed] cursor-pointer"
        title="Copy email address"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-[#67e8f9]" /> : <Copy className="h-3.5 w-3.5 text-[#c4b5fd]" />}
        <span>{copied ? 'Copied!' : 'Copy'}</span>
      </button>

      {/* Phone Call hotspot + WhatsApp quick pill */}
      <a
        href={PORTFOLIO_LINKS.phoneUrl}
        aria-label={`Call ${PORTFOLIO_LINKS.phoneDisplay}`}
        title={`Call ${PORTFOLIO_LINKS.phoneDisplay}`}
        className="interactive-hotspot pointer-events-auto absolute left-[638px] top-[544px] h-[46px] w-[224px] rounded-xl border border-transparent hover:border-[#8b5cf6]/60 hover:bg-white/5"
      />
      <a
        href={PORTFOLIO_LINKS.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp ${PORTFOLIO_LINKS.whatsappDisplay}`}
        title={`Open WhatsApp ${PORTFOLIO_LINKS.whatsappDisplay}`}
        className="interactive-hotspot pointer-events-auto absolute left-[872px] top-[550px] flex h-[34px] items-center gap-1.5 rounded-full border border-[#22c55e]/60 bg-[#16a34a]/90 px-3.5 text-xs font-bold text-white shadow-[0_6px_18px_rgba(22,163,74,0.35)] hover:bg-[#15803d]"
      >
        <WhatsAppIcon className="h-3.5 w-3.5" />
        <span>WhatsApp · 8527873670</span>
      </a>

      {/* Instagram hotspot */}
      <a
        href={PORTFOLIO_LINKS.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open Instagram @${PORTFOLIO_LINKS.instagramHandle}`}
        title={`Open Instagram @${PORTFOLIO_LINKS.instagramHandle}`}
        className="interactive-hotspot pointer-events-auto absolute left-[638px] top-[598px] h-[46px] w-[220px] rounded-xl border border-transparent hover:border-[#e1306c]/60 hover:bg-white/5"
      />

      {/* LinkedIn hotspot */}
      <a
        href={PORTFOLIO_LINKS.linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open LinkedIn Profile"
        title="Open LinkedIn — Omkar Nath Chauhan"
        className="interactive-hotspot pointer-events-auto absolute left-[638px] top-[652px] h-[46px] w-[475px] rounded-xl border border-transparent hover:border-[#38bdf8]/60 hover:bg-white/5"
      />
    </div>
  )
}

function ThankYouOverlay() {
  return (
    <div className="absolute left-[112px] top-[668px] flex max-w-[510px] flex-wrap items-center gap-3">
      <a
        href={PORTFOLIO_LINKS.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="interactive-hotspot flex items-center gap-2 rounded-full border-2 border-[#1a151b] bg-[#22c55e] px-5 py-3 text-sm font-extrabold text-[#052e16] shadow-[0_5px_0_#1a151b] hover:bg-[#4ade80]"
      >
        <WhatsAppIcon className="h-4 w-4" />
        <span>WhatsApp · 8527873670</span>
      </a>

      <a
        href={PORTFOLIO_LINKS.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="interactive-hotspot flex items-center gap-2 rounded-full border-2 border-[#1a151b] bg-white px-5 py-3 text-sm font-bold text-[#1a151b] shadow-[0_5px_0_#1a151b] hover:bg-[#fce7f3]"
      >
        <InstagramIcon className="h-4 w-4 text-[#e1306c]" />
        <span>@{PORTFOLIO_LINKS.instagramHandle}</span>
      </a>

      <a
        href={PORTFOLIO_LINKS.linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="interactive-hotspot flex items-center gap-2 rounded-full border-2 border-[#1a151b] bg-white px-5 py-3 text-sm font-bold text-[#1a151b] shadow-[0_5px_0_#1a151b] hover:bg-[#e0f2fe]"
      >
        <LinkedinIcon className="h-4 w-4 text-[#0a66c2]" />
        <span>LinkedIn</span>
      </a>

      <a
        href={PORTFOLIO_LINKS.emailUrl}
        className="interactive-hotspot flex items-center gap-2 rounded-full border-2 border-[#1a151b] bg-[#67e8f9] px-5 py-3 text-sm font-bold text-[#1a151b] shadow-[0_5px_0_#1a151b] hover:bg-[#a5f3fc]"
      >
        <Mail className="h-4 w-4" />
        <span>Email Me</span>
      </a>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="interactive-hotspot flex items-center gap-1.5 rounded-full border-2 border-white/40 bg-[#1a151b]/70 px-4 py-3 text-sm font-bold text-white hover:bg-[#1a151b] cursor-pointer"
      >
        <ArrowUp className="h-4 w-4 text-[#67e8f9]" />
        <span>Top</span>
      </button>
    </div>
  )
}

export type DeckSectionEntry = {
  key: string
  id?: string
  height: number
  Component: React.ComponentType
  overlay?: React.ReactNode
}

export const PORTFOLIO_DECK_SECTIONS: DeckSectionEntry[] = [
  { key: '01-hero', id: 'hero', height: 806, Component: Node_15_133, overlay: <HeroOverlay /> },
  { key: '02-about', id: 'about', height: 820, Component: Node_6_199, overlay: <AboutContactsOverlay /> },
  { key: '03-skills', id: 'skills', height: 820, Component: Node_6_363 },
  { key: '04-experience', id: 'experience', height: 980, Component: Node_6_587 },
  { key: '05-contents', id: 'contents', height: 1904, Component: Section05Contents },

  // Project 01 — FOODIE
  { key: '06-foodie-divider', id: 'project-foodie', height: 1010, Component: Node_8_106 },
  {
    key: '07-foodie-cover',
    height: 820,
    Component: Node_81_158,
    overlay: (
      <button
        type="button"
        onClick={() => scrollToId('foodie-screens')}
        aria-label="Jump to FOODIE Complete App Screens"
        title="Jump to FOODIE Complete App Screens"
        className="interactive-hotspot absolute left-[72px] top-[582px] h-[56px] w-[300px] cursor-pointer rounded-full opacity-0 hover:opacity-100 bg-white/15"
      />
    ),
  },
  { key: '08-foodie-overview', height: 1050, Component: Node_81_307 },
  { key: '09-foodie-problem', height: 690, Component: Node_81_569 },
  { key: '10-foodie-persona', height: 700, Component: Node_81_657 },
  { key: '11-foodie-journey', height: 650, Component: Node_81_714 },
  { key: '12-foodie-ia', height: 660, Component: Node_81_786 },
  { key: '13-foodie-wireframes', height: 740, Component: Node_81_878 },
  { key: '14-foodie-ds', height: 740, Component: Node_81_982 },
  { key: '15-foodie-screens', id: 'foodie-screens', height: 1320, Component: Node_81_1056 },
  { key: '16-foodie-flow', height: 640, Component: Node_81_1487 },
  { key: '17-foodie-mockups', height: 820, Component: Node_81_1576 },
  { key: '18-foodie-closing', height: 1000, Component: Node_81_1720 },

  // Project 02 — TRAVELNEST
  { key: '19-travelnest-divider', id: 'project-travelnest', height: 1010, Component: Node_158_2037 },
  {
    key: '20-travelnest-cover',
    height: 1340,
    Component: Node_151_328,
    overlay: (
      <button
        type="button"
        onClick={() => scrollToId('travelnest-screens')}
        aria-label="Jump to TRAVELNEST High-Fidelity Screens"
        title="Jump to TRAVELNEST High-Fidelity Screens"
        className="interactive-hotspot absolute left-[1094px] top-[1048px] h-[68px] w-[168px] cursor-pointer rounded-full opacity-0 hover:opacity-100 bg-white/15"
      />
    ),
  },
  { key: '21-travelnest-overview', height: 980, Component: Node_151_515 },
  { key: '22-travelnest-problem', height: 1080, Component: Node_151_614 },
  { key: '23-travelnest-research', height: 1040, Component: Node_151_730 },
  { key: '24-travelnest-persona', height: 1060, Component: Node_151_827 },
  { key: '25-travelnest-journey', height: 980, Component: Node_151_932 },
  { key: '26-travelnest-ia', height: 960, Component: Node_152_627 },
  { key: '27-travelnest-flow', height: 900, Component: Node_152_783 },
  { key: '28-travelnest-wireframes', height: 1240, Component: Node_152_931 },
  { key: '29-travelnest-ds', height: 1260, Component: Node_152_1319 },
  { key: '30-travelnest-screens', id: 'travelnest-screens', height: 3760, Component: Section30TravelnestScreens },
  { key: '31-travelnest-final', height: 1140, Component: Node_152_2762 },

  // Project 03 — CINESTREAM
  { key: '32-cinestream-divider', id: 'project-cinestream', height: 1010, Component: Node_186_3453 },
  { key: '33-p7-01-cover', height: 1341, Component: Node_230_3453 },
  { key: '34-p7-02-overview', height: 1010, Component: Node_230_3545 },
  { key: '35-p7-03-problem', height: 1080, Component: Node_230_3647 },
  { key: '36-p7-04-persona', height: 1000, Component: Node_230_3750 },
  { key: '37-p7-05-journey', height: 1000, Component: Node_230_3839 },
  { key: '38-p7-06-flow', height: 1070, Component: Node_230_3943 },
  { key: '39-p7-07-wireframes', height: 1024, Component: Node_231_3453 },
  { key: '40-p7-08-ds', height: 1780, Component: Node_231_3601 },
  { key: '41-p7-09-brand', height: 1000, Component: Node_231_3816 },
  { key: '42-p7-10-screens', id: 'cinestream-screens', height: 1660, Component: Node_232_3473 },
  { key: '43-p7-11-discovery', height: 1180, Component: Node_232_3667 },
  { key: '44-p7-12-interaction', height: 1000, Component: Node_232_3749 },
  { key: '45-p7-13-showcase', height: 1120, Component: Node_232_3831 },
  { key: '46-p7-14-closing', height: 1090, Component: Node_232_3912 },

  // Project 04 — LEARNOVA
  { key: '47-learnova-divider', id: 'project-learnova', height: 1010, Component: Node_263_3481 },
  { key: '48-ln-01-cover', height: 960, Component: Node_305_3481 },
  { key: '49-ln-02-overview', height: 760, Component: Node_305_3618 },
  { key: '50-ln-03-problem', height: 860, Component: Node_305_3738 },
  { key: '51-ln-04-solution', height: 920, Component: Node_305_3866 },
  { key: '52-ln-05-personas', height: 860, Component: Node_305_3980 },
  { key: '53-ln-06-journey', height: 680, Component: Node_305_4090 },
  { key: '54-ln-07-ia', height: 780, Component: Node_305_4215 },
  { key: '55-ln-08-wireframes', height: 940, Component: Node_305_4364 },
  { key: '56-ln-09-ds', height: 2180, Component: Node_305_4496 },
  { key: '57-ln-10-icon', height: 820, Component: Node_305_4850 },
  { key: '58-ln-11-screens', id: 'learnova-screens', height: 2780, Component: SectionLearnova11Screens },
  { key: '59-ln-12-interactions', height: 1080, Component: Node_305_5549 },
  { key: '60-ln-13-gamification', height: 940, Component: Node_305_5730 },
  { key: '61-ln-14-responsive', height: 920, Component: Node_305_5870 },
  { key: '62-ln-15-final', height: 1020, Component: Node_305_5995 },
  { key: '63-ln-16-thankyou', height: 840, Component: Node_305_6166 },

  // Outro
  { key: '64-thank-you', id: 'thank-you', height: 1010, Component: Node_309_3655, overlay: <ThankYouOverlay /> },
]
