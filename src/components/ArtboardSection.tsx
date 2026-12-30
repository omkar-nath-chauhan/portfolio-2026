import React from 'react'

type ArtboardSectionProps = {
  id?: string
  height: number
  scale: number
  children: React.ReactNode
  overlay?: React.ReactNode
}

/**
 * Renders a 1440px Figma section frame scaled proportionally to the viewport width
 * while keeping exact 1:1 desktop dimensions on >=1440px viewports and zero horizontal overflow.
 */
export function ArtboardSection({
  id,
  height,
  scale,
  children,
  overlay,
}: ArtboardSectionProps) {
  const scaledWidth = 1440 * scale
  const scaledHeight = height * scale

  return (
    <section
      id={id}
      className="relative mx-auto overflow-hidden"
      style={{
        width: `${scaledWidth}px`,
        height: `${scaledHeight}px`,
      }}
    >
      <div
        className="portfolio-artboard-root relative"
        style={{
          height: `${height}px`,
          transform: `scale(${scale})`,
        }}
      >
        {children}
        {overlay}
      </div>
    </section>
  )
}
