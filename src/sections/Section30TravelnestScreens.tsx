import React from 'react'
import Node_152_1600 from './raw/Node_152_1600'
import Node_152_1601 from './raw/Node_152_1601'
import Node_152_1603 from './raw/Node_152_1603'
import Node_152_1605 from './raw/Node_152_1605'
import Node_152_1607 from './raw/Node_152_1607'
import Node_152_1716 from './raw/Node_152_1716'
import Node_152_1963 from './raw/Node_152_1963'
import Node_152_2196 from './raw/Node_152_2196'
import Node_152_2485 from './raw/Node_152_2485'
import Node_152_2759 from './raw/Node_152_2759'

export default function Section30TravelnestScreens() {
  return (
    <div
      className="relative size-full overflow-hidden bg-[#fff8e8]"
      data-node-id="152:1518"
      data-name="30 · TRAVELNEST — 11 High-Fidelity UI Screens"
    >
      {/* 64px Blueprint Grid */}
      <div
        aria-hidden={true}
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(8, 125, 229, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(8, 125, 229, 0.08) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="absolute left-[96px] top-[58px] h-[35px] w-[226px]">
        <Node_152_1600 />
      </div>
      <div className="absolute left-[1254px] top-[44px] size-[96px]">
        <Node_152_1601 />
      </div>
      <h2
        className="absolute left-[96px] top-[112px] w-[847px] font-['Plus_Jakarta_Sans'] font-extrabold text-[44px] leading-[56px] tracking-[-0.02em] text-[#073b75] whitespace-nowrap"
        data-node-id="152:1602"
      >
        HIGH-FIDELITY MOBILE SHOWCASE
      </h2>
      <div className="absolute left-[96px] top-[176px] h-[22px] w-[480px]">
        <Node_152_1603 />
      </div>
      <div className="absolute left-[830px] top-[60px] h-[39.6px] w-[317.6px]">
        <Node_152_1605 />
      </div>

      {/* 5 Screen Clusters */}
      <div className="absolute left-[64px] top-[224px] h-[656px] w-[1312px]">
        <Node_152_1607 />
      </div>
      <div className="absolute left-[64px] top-[910px] h-[656px] w-[1312px]">
        <Node_152_1716 />
      </div>
      <div className="absolute left-[64px] top-[1596px] h-[656px] w-[1312px]">
        <Node_152_1963 />
      </div>
      <div className="absolute left-[64px] top-[2282px] h-[634px] w-[1312px]">
        <Node_152_2196 />
      </div>
      <div className="absolute left-[64px] top-[2956px] h-[634px] w-[1312px]">
        <Node_152_2485 />
      </div>

      {/* Bottom Wave */}
      <div className="pointer-events-none absolute left-0 top-[3676px] h-[84px] w-[1440px]">
        <Node_152_2759 />
      </div>
    </div>
  )
}
