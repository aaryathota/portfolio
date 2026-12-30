import type { CSSProperties } from 'react'
import type { ProjectCardData } from '../../data/cards'

/** Front (project) and back of one card. The parent element carries the 3D transform. */
export function CardFaces({ card }: { card: ProjectCardData }) {
  const colours = { background: card.ground, color: card.ink } as CSSProperties
  return (
    <>
      <span className="sky-face" data-plain={!card.image || undefined} style={colours}>
        <span className="sky-card-name">{card.name}</span>
        <span className="sky-card-detail">{card.detail}</span>
        {card.image && <img src={card.image} alt="" width={640} height={400} draggable={false} decoding="async" />}
        {card.preview && <span className="sky-chip">Interface preview</span>}
      </span>
      <span className="sky-face sky-back" aria-hidden="true" style={colours}><span>a</span></span>
    </>
  )
}
