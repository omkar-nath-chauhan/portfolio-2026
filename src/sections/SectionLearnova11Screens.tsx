import React from 'react'
import Node_305_4987 from './raw/Node_305_4987'
import Node_305_4991 from './raw/Node_305_4991'
import Node_305_4994 from './raw/Node_305_4994'
import Node_305_5013 from './raw/Node_305_5013'
import Node_305_5036 from './raw/Node_305_5036'
import Node_305_5070 from './raw/Node_305_5070'
import Node_305_5114 from './raw/Node_305_5114'
import Node_305_5159 from './raw/Node_305_5159'
import Node_305_5200 from './raw/Node_305_5200'
import Node_305_5239 from './raw/Node_305_5239'
import Node_305_5269 from './raw/Node_305_5269'
import Node_305_5306 from './raw/Node_305_5306'
import Node_305_5344 from './raw/Node_305_5344'
import Node_305_5399 from './raw/Node_305_5399'
import Node_305_5454 from './raw/Node_305_5454'
import Node_305_5494 from './raw/Node_305_5494'
import Node_305_5530 from './raw/Node_305_5530'

const SCREENS = [
  { id: '305:4994', left: 80, top: 210, Component: Node_305_4994 },
  { id: '305:5013', left: 418, top: 210, Component: Node_305_5013 },
  { id: '305:5036', left: 756, top: 210, Component: Node_305_5036 },
  { id: '305:5070', left: 1094, top: 210, Component: Node_305_5070 },
  { id: '305:5114', left: 80, top: 836, Component: Node_305_5114 },
  { id: '305:5159', left: 418, top: 836, Component: Node_305_5159 },
  { id: '305:5200', left: 756, top: 836, Component: Node_305_5200 },
  { id: '305:5239', left: 1094, top: 836, Component: Node_305_5239 },
  { id: '305:5269', left: 80, top: 1462, Component: Node_305_5269 },
  { id: '305:5306', left: 418, top: 1462, Component: Node_305_5306 },
  { id: '305:5344', left: 756, top: 1462, Component: Node_305_5344 },
  { id: '305:5399', left: 1094, top: 1462, Component: Node_305_5399 },
  { id: '305:5454', left: 80, top: 2088, Component: Node_305_5454 },
  { id: '305:5494', left: 418, top: 2088, Component: Node_305_5494 },
] as const

export default function SectionLearnova11Screens() {
  return (
    <div
      className="relative size-full overflow-hidden bg-[#f8f3e9]"
      data-node-id="305:4984"
      data-name="LEARNOVA · SECTION 11 — MOBILE APP SCREENS"
    >
      {/* Ambient soft blobs */}
      <div
        aria-hidden={true}
        className="pointer-events-none absolute left-[1040px] top-[420px] size-[520px] rounded-full bg-[#086b68]/6 blur-[60px]"
      />
      <div
        aria-hidden={true}
        className="pointer-events-none absolute left-[-160px] top-[1400px] size-[560px] rounded-full bg-[#f4bc65]/12 blur-[60px]"
      />

      <div className="absolute left-[80px] top-[56px] h-[30px] w-[180px]">
        <Node_305_4987 />
      </div>
      <h2
        className="absolute left-[80px] top-[96px] font-['Fraunces'] font-bold text-[40px] leading-normal text-[#252a28] whitespace-nowrap"
        data-node-id="305:4989"
        style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
      >
        14 High-Fidelity Mobile Screens
      </h2>
      <p
        className="absolute left-[80px] top-[148px] w-[800px] font-['Manrope'] font-medium text-[16px] leading-normal text-[#92958c]"
        data-node-id="305:4990"
      >
        Complete end-to-end learning ecosystem engineered for clarity, micro-motivation, and zero visual fatigue.
      </p>
      <div className="absolute left-[1072px] top-[64px] h-[76px] w-[288px]">
        <Node_305_4991 />
      </div>

      {SCREENS.map(({ id, left, top, Component }) => (
        <div
          key={id}
          className="absolute h-[590px] w-[264px]"
          style={{ left: `${left}px`, top: `${top}px` }}
        >
          <Component />
        </div>
      ))}

      <div className="absolute left-[756px] top-[2124px] h-[544px] w-[604px]">
        <Node_305_5530 />
      </div>
    </div>
  )
}
