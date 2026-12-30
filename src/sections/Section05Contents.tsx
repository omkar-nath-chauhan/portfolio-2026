import React from 'react'
import Node_42_29 from './raw/Node_42_29'
import Node_40_755 from './raw/Node_40_755'
import Node_40_757 from './raw/Node_40_757'
import Node_40_767 from './raw/Node_40_767'
import Node_40_777 from './raw/Node_40_777'
import Node_40_787 from './raw/Node_40_787'
import Node_40_797 from './raw/Node_40_797'
import Node_40_807 from './raw/Node_40_807'
import Node_40_817 from './raw/Node_40_817'
import Node_40_827 from './raw/Node_40_827'
import Node_40_831 from './raw/Node_40_831'
import Node_40_833 from './raw/Node_40_833'

const CONTENTS_CARDS = [
  {
    id: '40:757',
    label: '01 - Graphic Design',
    targetId: 'project-foodie',
    left: 142,
    top: 318,
    Component: Node_40_757,
  },
  {
    id: '40:767',
    label: '02 - Brand Identity',
    targetId: 'skills',
    left: 142,
    top: 522,
    Component: Node_40_767,
  },
  {
    id: '40:777',
    label: '03 - UI/UX Design',
    targetId: 'project-foodie',
    left: 142,
    top: 726,
    Component: Node_40_777,
  },
  {
    id: '40:787',
    label: '04 - Web Design',
    targetId: 'project-cinestream',
    left: 786,
    top: 970,
    Component: Node_40_787,
  },
  {
    id: '40:797',
    label: '05 - Social Media Design',
    targetId: 'experience',
    left: 786,
    top: 1174,
    Component: Node_40_797,
  },
  {
    id: '40:807',
    label: '06 - Branding & Packaging',
    targetId: 'project-travelnest',
    left: 786,
    top: 1378,
    Component: Node_40_807,
  },
  {
    id: '40:817',
    label: '07 - Personal Projects',
    targetId: 'project-learnova',
    left: 786,
    top: 1582,
    Component: Node_40_817,
  },
] as const

export default function Section05Contents() {
  const scrollTo = (targetId: string) => {
    const el = document.getElementById(targetId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div
      className="relative size-full overflow-hidden"
      data-node-id="6:734"
      data-name="05 · Contents"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 60% 55% at 50% 50%, #7c3aed 0%, #6d28d9 72%, #561cc2 100%)',
      }}
    >
      {/* Subtle 18px halftone dot grid matching BG Halftone Texture (40:31) */}
      <div
        aria-hidden={true}
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.09) 2.2px, transparent 2.2px)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* HUD Frame & Accents (42:29) */}
      <div className="pointer-events-none absolute inset-0">
        <Node_42_29 />
      </div>

      {/* CONTENTS Heading (40:754) */}
      <h2
        className="absolute left-[564px] top-[146px] w-[312px] text-center font-['Goldman'] font-bold text-[44px] leading-[55px] tracking-[0.04em] text-white whitespace-nowrap"
        data-node-id="40:754"
      >
        CONTENTS
      </h2>

      {/* Zigzag Dashed Connector Path (40:755) */}
      <div className="pointer-events-none absolute inset-0">
        <Node_40_755 />
      </div>

      {/* Action Bursts & Mascots */}
      <div className="pointer-events-none absolute left-[1175px] top-[338px] size-[96px]">
        <Node_40_827 />
      </div>
      <div className="pointer-events-none absolute left-[816px] top-[344px] h-[430px] w-[412px]">
        <Node_40_831 />
      </div>
      <div
        aria-hidden={true}
        className="pointer-events-none absolute left-[248px] top-[1712px] h-[28px] w-[248px] rounded-full bg-black/25 blur-[6px]"
        data-node-id="40:832"
      />
      <div className="pointer-events-none absolute left-[174px] top-[1106px] h-[632px] w-[396px]">
        <Node_40_833 />
      </div>

      {/* Interactive Category Cards (01 - 07) */}
      {CONTENTS_CARDS.map(({ id, label, targetId, left, top, Component }) => (
        <button
          key={id}
          type="button"
          onClick={() => scrollTo(targetId)}
          aria-label={`Jump to ${label}`}
          title={`Jump to ${label}`}
          className="interactive-hotspot absolute h-[154px] w-[526px] cursor-pointer rounded-xl text-left"
          style={{ left: `${left}px`, top: `${top}px` }}
        >
          <Component />
        </button>
      ))}
    </div>
  )
}
