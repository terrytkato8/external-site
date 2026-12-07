import Seo from '../components/Seo'
import TeamCard from '../components/TeamCard'
import { getTeamsWithPeople } from '../data/team'
import { staticRoutes } from '../data/seo-config'

/**
 * Route: `/about-us/team` — "Meet the Team".
 *
 * Everyone at the studio on their own trading card, one section per team
 * (order from `TEAMS` in `src/data/team.js`). Cards flip on click. Linked
 * from the About dropdown in `Nav` and the Studio section of `MobileMenu`.
 */
export default function TeamPage() {
  return (
    <>
      <Seo path="/about-us/team" {...staticRoutes['/about-us/team']} />
      <section className="team-page">
        <div className="team-heading">
          <h1 className="team-heading__title">Meet the Team</h1>
          <p className="team-heading__description">
            Everyone at Kato.8, dealt out as a trading card. Click a card to flip it.
          </p>
        </div>
        {getTeamsWithPeople().map((group) => (
          <section className="team-group" key={group.slug} aria-labelledby={`team-${group.slug}`}>
            <h2 className="team-group__title" id={`team-${group.slug}`}>
              {group.label}
            </h2>
            <div className="team-grid">
              {group.people.map((person) => (
                <TeamCard key={person.slug} person={person} />
              ))}
            </div>
          </section>
        ))}
      </section>
    </>
  )
}
