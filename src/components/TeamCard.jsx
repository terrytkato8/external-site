import { useState } from 'react'
import { asset } from '../utils/asset.js'
import { CARD_BACKS } from '../data/team'

/**
 * One team member's trading card. The front is the designer's finished card
 * (`person.card`); clicking flips it to the back for the card's frame
 * style (`CARD_BACKS`). Name and title sit in a caption
 * under the card, and the bio goes in the front image's alt text, since the
 * art carries it as pixels.
 *
 * Props:
 *   person — a record from `src/data/team.js`.
 */
export default function TeamCard({ person }) {
  const [flipped, setFlipped] = useState(false)
  const alt = [`${person.name}${person.role ? `, ${person.role}` : ''}.`, person.bio].filter(Boolean).join(' ')

  return (
    <figure className="team-card">
      <button
        type="button"
        className="team-card__button"
        aria-pressed={flipped}
        aria-label={`${person.name}: ${flipped ? 'show front' : 'flip card'}`}
        onClick={() => setFlipped((f) => !f)}
      >
        <span className="team-card__inner">
          <span className="team-card__face">
            <img
              className="team-card__img"
              src={asset(person.card)}
              alt={alt}
              width="500"
              height="700"
              loading="lazy"
            />
          </span>
          <span className="team-card__face team-card__face--back">
            <img
              className="team-card__img"
              src={asset(CARD_BACKS[person.style] || CARD_BACKS.pokemon)}
              alt=""
              width="500"
              height="700"
              loading="lazy"
            />
          </span>
        </span>
      </button>
      <figcaption className="team-card__caption">
        <span className="team-card__name">{person.name}</span>
        {person.role && <span className="team-card__role">{person.role}</span>}
      </figcaption>
    </figure>
  )
}
